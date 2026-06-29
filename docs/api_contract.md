# API Contract

## Health

`GET /health` returns `200` with `{ "status": "ok" }`.

## Errors

Errors use `{ "error": { "code": string, "message": string } }`.
