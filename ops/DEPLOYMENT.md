# Deployment

## Static site (current production)
- Source: repo/site/
- Destination: /var/www/foundationarchitect
- Trigger: webhook deploy-fa

## Future platform deployment
- Source: platform/fa-web (Next.js)
- Needs: build + reverse proxy + process manager
