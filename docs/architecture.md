# Architecture

The backend foundation uses a small modular HTTP application. Routes coordinate requests, middleware handles cross-cutting behavior, configuration is validated at startup, and the database layer is isolated behind a connection abstraction.
