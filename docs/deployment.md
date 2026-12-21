# Deployment and domain

The site is hosted on **Vercel** and the domain is registered at **IONOS**.

| URL | Role |
| --- | --- |
| https://www.dgarzstudio.com | Primary domain (Production) |
| https://dgarzstudio.com | Redirects to `www` (308) |
| https://dgarz-studio.vercel.app | Default Vercel domain |

## Deploys

Vercel deploys automatically on every push to `main`. Work happens on `develop`, which is fast-forward merged into `main`:

```bash
git switch main
git merge --ff-only develop
git push origin main
git switch develop
```

## DNS records (IONOS)

Managed in IONOS: **Domains & SSL → dgarzstudio.com → DNS**.

| Type | Host | Value | Purpose |
| --- | --- | --- | --- |
| A | `@` | `216.198.79.1` | Vercel (apex) |
| CNAME | `www` | `981629f35b8fad65.vercel-dns-017.com` | Vercel (www) |

Always take these values from Vercel (**Project → Settings → Domains**). Vercel assigns them per project and they can change. If Vercel shows **DNS Change Recommended**, update the records in IONOS to match.

IONOS's "Default Site" records (A `74.208.236.95`, AAAA `2607:f1c0:…`, TXT `_dep_ws_mutex`) are **deactivated**. Don't turn them back on: the AAAA record in particular sends part of the traffic to IONOS and blocks SSL.

Keep the **Mail** records (MX, SPF TXT, `_dmarc`, `*._domainkey`, `autodiscover`). Email for the domain runs on IONOS.

## SSL

Vercel issues and renews the certificate for both domains automatically (Let's Encrypt). No SSL product from IONOS is needed.

## Checking the setup

```bash
dig +short dgarzstudio.com A           # 216.198.79.1
dig +short dgarzstudio.com AAAA        # (empty)
dig +short www.dgarzstudio.com CNAME   # 981629f35b8fad65.vercel-dns-017.com.
```

After a DNS change, resolvers may cache the old answer for up to 10 minutes (the IONOS SOA negative TTL is 600 s). To see a change sooner on macOS:

```bash
sudo dscacheutil -flushcache; sudo killall -HUP mDNSResponder
```
