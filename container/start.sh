#!/bin/sh
set -eu

for path in /run /var/cache/elabftw /var/lib/elabftw/uploads /var/lib/elabftw/exports; do
    mkdir -p "$path"
    chown 8998:8997 "$path"
done

# nginx and PHP-FPM reopen their log descriptors after the UID drops.
# Give them pipes owned by the application user and forward to StartOS logs.
logs="$(mktemp -d /tmp/elabftw-logs.XXXXXX)"
mkfifo "$logs/stdout" "$logs/stderr"
chown 8998:8997 "$logs/stdout" "$logs/stderr"
chmod 600 "$logs/stdout" "$logs/stderr"
cat "$logs/stdout" &
cat "$logs/stderr" >&2 &

exec /command/s6-setuidgid 8998:8997 /init >"$logs/stdout" 2>"$logs/stderr"
