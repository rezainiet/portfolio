# Ultra Card Backend

Foundation backend for Ultra Card.

## Scripts

- `npm run dev` starts the server with Node watch mode.
- `npm start` starts the server.
- `npm test` runs the test suite.
- `npm run healthcheck` verifies the `/health` endpoint of a running server.

## Environment

Copy `.env.example` and configure values for the target environment.

- `NODE_ENV`: `development`, `test`, or `production`.
- `PORT`: HTTP port.
- `DATABASE_URL`: database connection string. Required in production.
- `REQUEST_BODY_LIMIT`: maximum JSON request size.
- `SHUTDOWN_TIMEOUT_MS`: graceful shutdown timeout in milliseconds.
