#!/usr/bin/env bash
# Sobe Postgres + Redis locais para desenvolvimento (Replit / WSL / Linux).
# Idempotente: se já estiver rodando, não faz nada.

set -e

PGDATA="${PGDATA:-$HOME/.pgdata-maison}"
PG_LOG="$PGDATA/server.log"
PG_USER="${PGUSER:-medusa}"
PG_DB="${PGDB:-maison_commerce}"
PG_PORT="${PGPORT:-5432}"

echo "▸ Garantindo Postgres local…"

if [ ! -d "$PGDATA" ]; then
  echo "  · Inicializando cluster em $PGDATA"
  initdb -D "$PGDATA" -U "$PG_USER" --auth-local=trust --auth-host=trust > /dev/null
  echo "host all all 127.0.0.1/32 trust" >> "$PGDATA/pg_hba.conf"
fi

if pg_isready -h 127.0.0.1 -p "$PG_PORT" -q 2>/dev/null; then
  echo "  · Postgres já rodando em 127.0.0.1:$PG_PORT"
else
  echo "  · Iniciando Postgres em 127.0.0.1:$PG_PORT"
  pg_ctl -D "$PGDATA" -l "$PG_LOG" -o "-h 127.0.0.1 -p $PG_PORT -k /tmp" start
  sleep 1
fi

if psql -h 127.0.0.1 -p "$PG_PORT" -U "$PG_USER" -lqt | cut -d \| -f 1 | grep -qw "$PG_DB"; then
  echo "  · Database '$PG_DB' já existe"
else
  echo "  · Criando database '$PG_DB'"
  createdb -h 127.0.0.1 -p "$PG_PORT" -U "$PG_USER" "$PG_DB"
fi

echo "▸ Garantindo Redis local…"
if pgrep -x redis-server > /dev/null 2>&1; then
  echo "  · Redis já rodando"
else
  echo "  · Iniciando Redis em :6379"
  redis-server --daemonize yes --port 6379 --dir /tmp
  sleep 0.3
fi

echo "✓ Serviços prontos."
echo ""
echo "  DATABASE_URL=postgres://${PG_USER}@127.0.0.1:${PG_PORT}/${PG_DB}"
echo "  REDIS_URL=redis://127.0.0.1:6379"
