# Foundation Architect - Runbook

## Production (Current)
- Web root: /var/www/foundationarchitect
- Deploy: webhook -> deploy-fa -> rsync site/ -> /var/www/foundationarchitect
- Caddy: file_server (static)

## Platform (Future)
- Next.js app lives in: platform/fa-web
- Deployment: build pipeline TBD (Phase C)
