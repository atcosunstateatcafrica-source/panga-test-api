# Panga demo API

A small NestJS shop API for testing panga's scans. All data is made up.

| Endpoint                                          | What it does                           |
| ------------------------------------------------- | -------------------------------------- |
| `GET /products`                                   | Open to everyone                       |
| `GET /orders`, `GET /orders/{id}`, `POST /orders` | Need the `X-API-Key` header            |
| `GET /reports`                                    | Always answers 500                     |
| `GET /slow`                                       | Takes 2 seconds                        |
| `GET /docs`                                       | The Swagger page                       |
| `GET /openapi.json`                               | The OpenAPI file to import into panga  |
| `GET /.well-known/panga-verification.txt`         | The code that proves you own this host |

## Mistakes made on purpose

Each one should give a finding in panga. Never copy this code into a real API.

| Endpoint                    | Finding                                    |
| --------------------------- | ------------------------------------------ |
| `GET /mistakes/no-login`    | `AUTH_NOT_ENFORCED`                        |
| `GET /mistakes/any-key`     | `ANY_KEY_ACCEPTED`                         |
| `GET /mistakes/crash`       | `AUTH_CRASH`                               |
| `GET /mistakes/users`       | `PASSWORD_EXPOSED`, `PERSONAL_DATA_PUBLIC` |
| `GET /mistakes/secret`      | `SECRET_EXPOSED`                           |
| `GET /mistakes/token`       | `TOKEN_EXPOSED`                            |
| `GET /mistakes/stack-trace` | `STACK_TRACE_EXPOSED`                      |
| `GET /mistakes/account`     | `PERSONAL_DATA`                            |

## Run it

Copy `.env.example` to `.env`, set `API_KEY`, then:

```bash
npm install
npm run start:dev
```

It runs on http://localhost:4000. Panga can't scan localhost, so deploy it first.

## Deploy to Render

Create a free web service from this repository:

- Build command: `npm ci --include=dev && npm run build`
- Start command: `npm start`
- Environment variables: `API_KEY`, and `PANGA_CODE` once panga has given you the code
