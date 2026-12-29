# CloudAI website
## Local development
Node 20.9+ (24 LTS recommended).

    npm ci
    cp .env.example .env.local
    npm run dev

Checks: `npm run lint && npm run typecheck && npm run build`

## Configuration
Name, email, LinkedIn: `src/lib/config.ts`. Domain: `NEXT_PUBLIC_SITE_URL`. Content: `src/lib/data.ts` (set `repo` to show a GitHub link). Replace `src/app/icon.svg` for the logo.

## Docker
    docker build --build-arg NEXT_PUBLIC_SITE_URL=https://your.domain -t cloudai .
    docker run -p 3000:3000 cloudai

## Contact backend (FastAPI)
Set `NEXT_PUBLIC_CONTACT_API_URL` and rebuild. The endpoint receives JSON `{name,email,company,service,description}` by POST. It must validate input again, rate-limit, restrict CORS, and return 2xx only once the message is safely accepted.

## AWS roadmap
See docs/deployment.md. Nothing is provisioned automatically.
