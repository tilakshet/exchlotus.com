#!/bin/sh
set -e

# Deliberately does NOT run database migrations. Migrations are applied once
# per deployment by the `migrate` service (docker-compose.prod.yml) BEFORE any
# application container is replaced — running them here meant every container
# start (restarts, crashes, scale-out) raced to migrate, and the schema
# changed under the live app as a side effect of booting.
#
# `exec` keeps the app as PID 1 so it receives SIGTERM directly and can shut
# down gracefully (see src/lib/shutdown.ts).
exec "$@"
