#!/bin/sh
set -eu

/usr/sbin/docker-entrypoint.sh
exec php /usr/local/lib/elabftw-bootstrap.php
