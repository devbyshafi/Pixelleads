#!/usr/bin/env bash
set -euo pipefail

RESTIC_REPOSITORY="${RESTIC_REPOSITORY:?RESTIC_REPOSITORY is required}"
RESTIC_PASSWORD="${RESTIC_PASSWORD:?RESTIC_PASSWORD is required}"
APP_STORAGE_ROOT="${APP_STORAGE_ROOT:-/srv/pixelleads/storage}"

export RESTIC_REPOSITORY
export RESTIC_PASSWORD

restic backup "$APP_STORAGE_ROOT"
restic forget --prune --keep-daily 7 --keep-weekly 4 --keep-monthly 3
