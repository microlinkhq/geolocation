<div align="center">
  <img src="https://github.com/microlinkhq/cdn/raw/master/dist/logo/banner.png#gh-light-mode-only" alt="microlink logo">
  <img src="https://github.com/microlinkhq/cdn/raw/master/dist/logo/banner-dark.png#gh-dark-mode-only" alt="microlink logo">
  <br>
  <br>
</div>

> Get detailed information about the incoming request based on the IP address

The following routes are exposed:

- [`/`](https://geolocation.microlink.io/) –
  It returns all the data based on the incoming request IP address.

- [`/airports`](https://geolocation.microlink.io/airports) –
  It returns airports data.

- [`/countries`](https://geolocation.microlink.io/countries?alpha2=ES) –
  It returns countries data. This endpoint allows to filter by alpha2, alpha3 or numeric.

- [`/headers`](https://geolocation.microlink.io/headers) –
  It returns incoming headers, except `forwarded` and any `x-vercel-*` header other than
  `x-vercel-ip-*`, `x-vercel-id` and `x-vercel-forwarded-for`, since Vercel puts credentials there.

## License

**microlink** © [Microlink](https://microlink.io), released under the [MIT](https://github.com/microlinkhq/sdk/blob/master/LICENSE.md) License.<br>
Authored and maintained by [Kiko Beats](https://kikobeats.com) with help from [contributors](https://github.com/microlinkhq/sdk/contributors).

> [microlink.io](https://microlink.io) · GitHub [microlinkhq](https://github.com/microlinkhq) · X [@microlinkhq](https://x.com/microlinkhq)
