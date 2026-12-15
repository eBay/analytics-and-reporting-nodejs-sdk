# ChangeLog

## 0.4.1 (12/14/2026)

### Fixed

- REST errors keep their HTTP status. `AnalyticsAndReportingException.statusCode` is now set for every HTTP error response, and the message reads `HTTP <status>: <eBay error message>` instead of `Unknown error`.

### Added

- `AnalyticsAndReportingException.responseBody` holds the decoded error response body, including eBay's `errors` array.

### Changed

- Regenerated from the latest SDK definitions.

## 0.4.0 (11/26/2026)

### Security

- REST clients check their URL before attaching the access token, also when you construct them directly instead of through `AnalyticsAndReportingClient`. REST clients re-check the current `allowedHosts` on every request.

### Added

- Local mock servers: a base URL may use plain `http` when its host is a loopback host (`127.0.0.1`, `::1` or `localhost`) that you also pass in `allowedHosts`, for example `allowedHosts: ["127.0.0.1"]`. Every other host still requires `https`. The new frozen `LOOPBACK_HOSTS` export lists the loopback hosts.

### Changed

- Hosts are compared lowercased and without IPv6 brackets, so `[::1]` and `::1` match.
- Rejected URLs now throw `URL must use https, or http on a loopback host: <url>` or `Host <host> is not trusted; add it to allowedHosts to send the access token there: <url>`, instead of `Invalid host: ...`.
- `GeneratedRestClient` takes an optional fourth `baseUrl` argument. When set, each request re-checks it.

## 0.3.0 (11/10/2026)

- **Security:** upgraded the generated REST clients to `@hey-api/openapi-ts` 0.99.0, which fixes [GHSA-hhx9-57xq-r5rw](https://osv.dev/vulnerability/GHSA-hhx9-57xq-r5rw) (CVE-2026-48819, prototype pollution in `buildClientParams`). The SDK no longer depends on the deprecated `@hey-api/client-fetch` package, which carried the affected code and has no fixed release. Each API now ships its own generated fetch client. The SDK never called the affected function, but dependency scanners flagged the package.
- **Breaking:** `DEFAULT_ALLOWED_HOSTS` now lists only the hosts this SDK's APIs use, plus their sandbox counterparts. Removed: `apim.ebay.com`, `apim.sandbox.ebay.com`, `apiz.ebay.com`, `apiz.sandbox.ebay.com`. If you point a base URL at one of these hosts, add it to the `allowedHosts` configuration option. Otherwise the client constructor throws `Invalid host`.
- **Breaking:** `GeneratedRestClient` is now generic, and its constructor takes the generated hey-api client instead of a base URL. This only affects code that subclasses it.

## 0.2.0 (10/20/2026)

- The following clients were added:
  - `AnalyticsClient`
- The following members were added to `AnalyticsAndReportingClient`:
  - `analytics`
  - `AnalyticsAndReportingClient(AnalyticsAndReportingConfiguration | undefined)`
