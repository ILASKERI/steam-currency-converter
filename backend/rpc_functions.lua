local logger     = require("logger")
local millennium = require("millennium")
local http       = require("http")
local json       = require("json")
local fs         = require("fs")
local utils      = require("utils")

-- Sources of rates, in the order they are tried. All of them are per 1 USD, so the figures
-- of one answer are never mixed with the figures of another. The primary one was once down
-- for two days; the second is a CDN copy of another service and knows every currency of the plugin.
local RATES_SOURCES = {
	{
		name = "open.er-api.com",
		url = "https://open.er-api.com/v6/latest/USD",
		-- the table of rates is under "rates", the keys are upper-case
		get_rates = function(data)
			return data.rates
		end,
	},
	{
		name = "jsdelivr currency-api",
		url = "https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/usd.min.json",
		-- the table of rates is under "usd", the keys are lower-case: they are raised here
		get_rates = function(data)
			if type(data.usd) ~= "table" then
				return nil
			end
			local out = {}
			for code, rate in pairs(data.usd) do
				if type(code) == "string" and type(rate) == "number" then
					out[code:upper()] = rate
				end
			end
			return out
		end,
	},
}

local CACHE_TTL = 24 * 3600

local rates = nil
local rates_source = nil
local fetched_at = 0
local last_attempt = 0
local FETCH_COOLDOWN = 60

local function count_rates(tbl)
	local n = 0
	for _ in pairs(tbl) do
		n = n + 1
	end
	return n
end

local function fetch_rates(force)
	local now = os.time()
	-- don't hammer the sources when offline: retry at most once per cooldown
	if not force and (now - last_attempt) < FETCH_COOLDOWN then
		return rates ~= nil
	end
	last_attempt = now

	for _, source in ipairs(RATES_SOURCES) do
		local res, err = http.get(source.url, {
			headers = { ["Accept"] = "application/json" },
			timeout = 15,
			user_agent = "Mozilla/5.0 (Millennium steam-currency-converter)",
		})

		if not res then
			logger:error("rates request to " .. source.name .. " failed: " .. tostring(err))
		elseif res.status ~= 200 then
			logger:error("rates request to " .. source.name .. " returned status " .. tostring(res.status))
		else
			local ok, data = pcall(json.decode, res.body)
			if not ok or type(data) ~= "table" then
				logger:error("failed to parse rates JSON from " .. source.name)
			else
				local parsed = source.get_rates(data)
				if type(parsed) == "table" and count_rates(parsed) > 0 then
					rates = parsed
					rates_source = source.name
					fetched_at = os.time()
					logger:info("rates updated from " .. source.name .. ", " .. count_rates(parsed) .. " currencies")
					return true
				end
				logger:error("no rates in the answer of " .. source.name)
			end
		end
	end

	-- every source failed: stale rates are better than nothing
	return rates ~= nil
end

local function ensure_rates()
	if rates and (os.time() - fetched_at) < CACHE_TTL then
		return true
	end
	return fetch_rates()
end

---@ffi
--- Get exchange rate: how many units of to_currency per 1 unit of from_currency.
---@param from_currency string ISO 4217 code
---@param to_currency string ISO 4217 code
---@return number rate (0 = error)
function get_rate(from_currency, to_currency)
	if type(from_currency) ~= "string" or type(to_currency) ~= "string" then
		return 0
	end

	from_currency = from_currency:upper()
	to_currency = to_currency:upper()

	if from_currency == to_currency then
		return 1
	end

	if not ensure_rates() then
		return 0
	end

	local from = rates[from_currency]
	local to = rates[to_currency]

	if type(from) ~= "number" or type(to) ~= "number" or from == 0 then
		logger:error("missing rate for " .. from_currency .. " or " .. to_currency)
		return 0
	end

	return to / from
end

---@ffi
--- Force-refresh the rates cache.
---@return boolean success
function refresh_rates()
	return fetch_rates(true)
end

---@ffi
--- Current plugin settings as a JSON string (for webkit).
---@return string
function get_settings()
	local ok, out = pcall(json.encode, {
		enabled = millennium.config.get("enabled"),
		targetCurrency = millennium.config.get("targetCurrency"),
		displayMode = millennium.config.get("displayMode"),
		steamPricing = millennium.config.get("steamPricing"),
	})
	if not ok then
		logger:error("get_settings encode failed: " .. tostring(out))
		return '{"enabled":true,"targetCurrency":"RUB","displayMode":"next","steamPricing":false}'
	end
	return out
end

---@ffi
--- Quick currency switch from webkit (Alt+C popup).
---@param target_currency string ISO 4217 code
---@return boolean success
function set_currency(target_currency)
	if type(target_currency) ~= "string" or #target_currency ~= 3 then
		return false
	end
	millennium.config.set("targetCurrency", target_currency:upper())
	return true
end

---@ffi
--- Generic settings setter for the webkit quick panel.
---@param key string setting key (enabled / displayMode / targetCurrency)
---@param value any new value
---@return boolean success
function set_setting(key, value)
	local allowed = { enabled = "boolean", targetCurrency = "string", displayMode = "string" }
	local expected = allowed[key]
	if not expected or type(value) ~= expected then
		return false
	end
	if key == "displayMode" and value ~= "next" and value ~= "replace" then
		return false
	end
	if key == "targetCurrency" and (#value ~= 3) then
		return false
	end
	millennium.config.set(key, value)
	return true
end

---@ffi
--- Check GitHub for the latest release tag (CSP blocks webkit fetches).
--- Uses the releases page (HTML) instead of the REST API to avoid anonymous rate limits (60/h per IP).
---@return string latest version tag, empty string on failure
function check_updates()
	local res, err = http.get("https://github.com/ILASKERI/steam-currency-converter/releases/latest", {
		headers = { ["Accept"] = "text/html", ["User-Agent"] = "Mozilla/5.0 (Millennium steam-currency-converter)" },
		timeout = 10,
	})
	if not res then
		logger:error("check_updates: request failed: " .. tostring(err))
		return ""
	end
	if res.status ~= 200 then
		logger:error("check_updates: status " .. tostring(res.status) .. " body: " .. tostring(res.body):sub(1, 200))
		return ""
	end
	local body = type(res.body) == "string" and res.body or ""
	-- the page title is "<tag> · <repo>"; also /releases/tag/<tag> links appear in markup
	local tag = body:match("<title>([%w%.%-]+)%s+·") or body:match("/releases/tag/(v[%w%.%-]+)")
	if not tag then
		logger:error("check_updates: could not parse tag from page (" .. #body .. " bytes)")
		return ""
	end
	tag = tag:gsub("^v", "")
	logger:info("check_updates: latest = " .. tag)
	return tag
end

local UPDATE_FILES = {
	"plugin.json",
	"backend/main.lua",
	"backend/rpc_functions.lua",
	".millennium/Dist/index.js",
	".millennium/Dist/webkit.js",
}

local function find_plugin_base()
	-- Millennium 3.7.0+: the backend CWD no longer points at the plugin dir,
	-- use the backend's own file path instead (utils.get_backend_path is the API extendium uses)
	local candidates = {}
	local ok_backend, backend_path = pcall(function()
		return utils.get_backend_path()
	end)
	if ok_backend and backend_path then
		candidates[#candidates + 1] = fs.parent_path(fs.parent_path(tostring(backend_path)))
		candidates[#candidates + 1] = fs.parent_path(tostring(backend_path))
	end
	candidates[#candidates + 1] = "."
	candidates[#candidates + 1] = fs.current_path()
	for _, cand in ipairs(candidates) do
		if cand and fs.exists(fs.join(cand, "plugin.json")) then
			return fs.absolute(cand)
		
		end
	end
	return nil
end

---@ffi
--- One-click self-update: download release files from GitHub and swap them in.
---@return string "ok <tag>" on success, "err <reason>" on failure
function self_update()
	local tag = check_updates()
	if not tag or tag == "" then
		return "err: could not fetch latest release"
	end
	tag = tag:gsub("^v", "")

	local base = find_plugin_base()
	if not base then
		return "err: plugin directory not found"
	end
	logger:info("self_update: base=" .. tostring(base) .. " tag=" .. tag)

	local list = table.concat(
		(function()
			local t = {}
			for _, f in ipairs(UPDATE_FILES) do
				t[#t + 1] = "'" .. f .. "'"
			end
			return t
		end)(),
		","
	)

	local ps = [[powershell -NoProfile -ExecutionPolicy Bypass -Command "$ErrorActionPreference='Stop'; $files=@(]]
		.. list
		.. [[); foreach($x in $files){ $u='https://raw.githubusercontent.com/ILASKERI/steam-currency-converter/v]]
		.. tag
		.. [[' + '/' + $x; $o=Join-Path ']]
		.. base
		.. [[' ($x + '.mccnew'); New-Item -ItemType Directory -Force -Path (Split-Path $o) | Out-Null; Invoke-WebRequest -Uri $u -OutFile $o -UseBasicParsing; if((Get-Item $o).Length -eq 0){ throw ('empty download: ' + $x) } }"]]

	local output, status = utils.exec(ps)
	logger:info("self_update: download status=" .. tostring(status) .. " out=" .. tostring(output):sub(1, 200))
	if status ~= 0 then
		return "err: download failed (" .. tostring(status) .. ")"
	end

	-- verify all staged files exist, then swap atomically
	for _, f in ipairs(UPDATE_FILES) do
		local staged = fs.join(base, f .. ".mccnew")
		if not fs.exists(staged) then
			return "err: staged file missing " .. f
		end
	end
	for _, f in ipairs(UPDATE_FILES) do
		local staged = fs.join(base, f .. ".mccnew")
		local target = fs.join(base, f)
		fs.remove(target)
		local ok, err = fs.rename(staged, target)
		if not ok then
			logger:error("self_update: rename failed for " .. f .. ": " .. tostring(err))
			return "err: swap failed " .. f
		end
	end

	logger:info("self_update: updated to v" .. tag)
	return "ok v" .. tag
end
logger:info("RPC functions registered")
