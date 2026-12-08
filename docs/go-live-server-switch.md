# Switching toynbeehall.org.uk to the new site (8 December 2026)

The new site runs on the staging server (185.116.215.249). toynbeehall.org.uk still points at the old WordPress server (92.204.211.28).

The live-domain settings are in `nginx/live/` and stay switched off until they are copied into `nginx-enabled/` on the server. That folder is not in git, so pushes and deploys never switch them on or off. Until then, the live hostnames get the staging password and noindex, as before.

| Stage | File in `nginx-enabled/live.conf` | What www.toynbeehall.org.uk does on this server |
|---|---|---|
| 0, now | none | Asks for the staging password, noindex (as before) |
| 1, DNS switched | `nginx/live/live-http.conf` | Serves the site over HTTP, with no password and no noindex. toynbeehall.org.uk redirects to www. Answers the certificate check. |
| 2, certificate issued | `nginx/live/live-https.conf` | Serves the site over HTTPS. Every http:// and non-www address redirects permanently to https://www.toynbeehall.org.uk. HSTS for a year. |

staging.toynbeehall.org.uk and the bare IP keep the password at every stage. All three stages were tested with nginx:alpine and stand-in certificates.

## What we know about the domain

- **DNS** is at GoDaddy (ns23/ns24.domaincontrol.com).
  - `toynbeehall.org.uk` has one A record, `92.204.211.28` (TTL about an hour).
  - `www` is a CNAME to `toynbeehall.org.uk`, so only the A record needs changing.
  - There are no IPv6 (AAAA) records.
- **Email** uses Microsoft 365 (MX `toynbeehall-org-uk.mail.protection.outlook.com`). Changing the A record doesn't affect it. Don't touch the MX or TXT records.
- **Google Search Console** is verified by a DNS TXT record (`google-site-verification=…`), so it stays verified.
- **cPanel:** `cpanel.toynbeehall.org.uk` is a CNAME to the main domain. After the switch it will reach the new server, not the old cPanel. Use the hosting company's own login to reach the old server.
- **HSTS:** the old site doesn't send HSTS, so browsers can use the plain-HTTP stage 1 for the few minutes it lasts.

## Before the switch

1. Push the change that adds this setup (stage 0 changes nothing on staging).
2. Make sure `.env` on the server has the Dotdigital API user for newsletter sign-ups (`DOTDIGITAL_API_USER`, `DOTDIGITAL_API_PASSWORD`; see `docs/forms-to-go-live.md`).
3. Optional: lower the TTL on the `toynbeehall.org.uk` A record to 600 seconds (10 minutes), so the change spreads faster. Do it at least an hour before the switch.

## The switch

Run these on the server in `/var/www/toynbee/toynbee-hall-website-frontend`.

1. **DNS:** in GoDaddy, change the `toynbeehall.org.uk` A record from `92.204.211.28` to `185.116.215.249`. Leave everything else.

2. **Stage 1, open the site over HTTP:**

   ```bash
   mkdir -p nginx-enabled && cp nginx/live/live-http.conf nginx-enabled/live.conf
   ```

   ```bash
   docker compose up -d --force-recreate --no-deps nginx && docker exec toynbee-nginx nginx -t
   ```

3. **Wait for DNS.** Both of these must print `185.116.215.249`:

   ```bash
   dig +short toynbeehall.org.uk @8.8.8.8
   ```

   ```bash
   dig +short www.toynbeehall.org.uk @8.8.8.8
   ```

4. **Get the certificate**, which covers both names. Replace the email address with an address that should get expiry warnings:

   ```bash
   docker compose run --rm --entrypoint certbot certbot certonly --webroot -w /var/www/certbot --cert-name www.toynbeehall.org.uk -d www.toynbeehall.org.uk -d toynbeehall.org.uk --email you@toynbeehall.org.uk --agree-tos --no-eff-email
   ```

5. **Stage 2, switch on HTTPS:**

   ```bash
   cp nginx/live/live-https.conf nginx-enabled/live.conf && docker compose up -d --force-recreate --no-deps nginx && docker exec toynbee-nginx nginx -t
   ```

6. **Check.** The first should be `200` with no `x-robots-tag`; the next two should be `301` to `https://www.toynbeehall.org.uk/`:

   ```bash
   curl -sI https://www.toynbeehall.org.uk/ | grep -i "^HTTP\|x-robots\|strict"
   ```

   ```bash
   curl -sI http://toynbeehall.org.uk/ | grep -i "^HTTP\|location"
   ```

   ```bash
   curl -sI https://toynbeehall.org.uk/about-us/ | grep -i "^HTTP\|location"
   ```

   ```bash
   curl -s https://www.toynbeehall.org.uk/robots.txt
   ```

   robots.txt should allow everything except `/search` and list the sitemap, not `Disallow: /`.

7. **Then:** follow "On the day of the switch" in `docs/seo-and-link-previews.md` (Search Console, Google Analytics Realtime, link previews).

## If something goes wrong

- **Put the password back on the live domain:**

  ```bash
  rm nginx-enabled/live.conf && docker compose up -d --force-recreate --no-deps nginx
  ```

- **Go back to the old site:** set the A record back to `92.204.211.28`.

## Certificate renewal

- The certbot container renews certificates automatically; they last 90 days and renew after 60.
- nginx only picks up a renewed certificate when it restarts. Every deploy restarts it.
- If there has been no deploy for a month, restart it by hand:

  ```bash
  docker compose up -d --force-recreate --no-deps nginx
  ```

  This is the same as for the staging certificates.
