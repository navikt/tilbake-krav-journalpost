# tilbake-krav-journalpost

Koblingstjeneste mellom tilbakekrevingskrav og journalposter. Et krav kan ha mange journalposter, og en journalpost kan høre til flere krav.

Tjenesten er ikke bygget ennå. Repoet inneholder et utkast til API-kontrakten, som vi bruker for å finne ut hva tjenesten skal gjøre.

**Swagger:** https://tilbake-krav-journalpost.ekstern.dev.nav.no/swagger/utkast/

## Kom i gang

Du trenger [mise](https://mise.jdx.dev/) og Docker.

```bash
mise install          # installerer vacuum
mise run lint         # linter openapi/openapi.yaml
mise run preview      # Swagger UI på http://localhost:8080/swagger/utkast/
```

`mise run preview` leser `openapi/openapi.yaml` fra disken. Last siden på nytt for å se endringer. Endrer du filer i `swagger/`, må du starte preview på nytt.

## Struktur

| Sti | Innhold |
|---|---|
| `openapi/openapi.yaml` | API-kontrakten (OpenAPI 3.1) |
| `swagger/` | Swagger UI, nginx-oppsett og Dockerfile |
| `.nais/docs.yaml` | Nais-manifest for Swagger-siden |
| `.nais/docs.dev-gcp.yaml` | Mixin for dev-gcp med ingress |
| `.github/workflows/deploy-docs.yaml` | Lint, bygg og deploy til dev-gcp |

## Deploy

En push til `main` som endrer spesifikasjonen, Swagger-filene eller Nais-manifestet, starter `deploy-docs.yaml`. Workflowen linter spesifikasjonen, bygger imaget og deployer til dev-gcp med `nais apply`. Du kan også starte den manuelt fra Actions-fanen.

## Henvendelser

Team utenlandsadresser.
