# AGENTS.md — tilbake-krav-journalpost

Linking service between recovery claims (tilbakekrevingskrav) and journal posts (journalposter). One claim can have many journal posts, and one journal post can belong to many claims.

The service is not implemented yet. The repo holds a draft OpenAPI contract, served with Swagger UI on Nais, used to decide what the service should do.

## Build & Test Commands

```bash
mise install          # install tools (vacuum)
mise run lint         # lint openapi/openapi.yaml with vacuum
mise run preview      # build image and serve Swagger UI at http://localhost:8080/swagger/utkast/
mise run build        # docker build -f swagger/Dockerfile
```

Run `mise run lint` after every change to `openapi/openapi.yaml`. It must pass with 0 errors and 0 warnings.

## Project Structure

```text
openapi/openapi.yaml        # API contract (OpenAPI 3.1), the source of truth
swagger/                    # Swagger UI (index.html, init.js), nginx.conf, Dockerfile
.nais/docs.yaml             # Nais base manifest for the docs app
.nais/docs.dev-gcp.yaml     # dev-gcp mixin (ingress)
.github/workflows/deploy-docs.yaml  # lint, build, nais apply to dev-gcp
mise.toml                   # tool versions and tasks
```

## Code Style

### OpenAPI contract

- Write descriptions in Norwegian (bokmål).
- No questions or open issues in the spec. The team raises those elsewhere.
- Do not describe who calls the API or when. There may be several clients.
- `kravId`: letters and digits only, max 40 chars. `journalpostId`: digits only, sent as a string, max 20 chars.
- Examples use synthetic IDs in the real formats. Never real fødselsnummer, saksnummer or other personal data: the Swagger page is public.
- Errors use RFC 9457 (`application/problem+json`, `Problem` schema).
- Planned changes go in the operation description under `**Planlagt endring:**`.
- Auth is Entra ID (`entraId` bearer scheme).

### Planned data model

One PostgreSQL table, `kobling`, primary key `(krav_id, journalpost_id)`. The API looks up by claim only, so no extra index is needed. Keep the spec consistent with this model.

### Nais and Docker

- Nais runs with a read-only root filesystem. nginx writes only to `/tmp`. Local runs use `--read-only --tmpfs /tmp` to match.
- Manifests use environment mixins (`<app>.yaml` + `<app>.<env>.yaml`). Lists are concatenated on merge, so env-specific list values go only in the mixin.
- A future application gets its own `app.yaml`, root `Dockerfile` and workflow. Use `image_suffix` to keep images apart.

### Minimal Editing

When fixing a bug or implementing a feature, change only what is necessary.
Do not rename variables, restructure working code, or refactor beyond the task at hand.
Keep diffs small and focused so they are easy to review.

## Git Workflow

Push to `main` deploys the docs to dev-gcp via `deploy-docs.yaml`. Pin GitHub Actions to commit SHAs.

## Boundaries

### ✅ Always

- Run `mise run lint` after changing the spec
- Follow existing code patterns in the project
- Preserve existing code structure — do not reorganize or refactor beyond the task
- Validate all external input

### ⚠️ Ask First

- Changing authentication mechanisms
- Adding new dependencies
- Modifying database schema
- Changing the Swagger ingress or making it require login

### 🚫 Never

- Commit secrets or credentials
- Skip input validation on external boundaries
- Put real personal data in spec examples
