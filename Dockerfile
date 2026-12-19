# syntax=docker/dockerfile:1
ARG TARGETARCH

# The 6.1.3 ARM64 image contains PHP 8.4.28. Build Alpine 3.25's corrected
# recipe only for this platform. Its pinned APKBUILD verifies the source and
# patches with SHA-512. Neither the compiler nor its signing key ships.
FROM alpine:3.25.1@sha256:deacde40308b959536d03736c06b3d40e090189155a25fe244ec5c606cf9dc2e AS php-packages
WORKDIR /home/build/community/php84
ARG recipe=https://raw.githubusercontent.com/alpinelinux/aports/abdc84a1f1bccd4c68832ca4f4faf648b606066a/community/php84
ADD --checksum=sha256:71641165972a827905f2cad2a19781ba5198dad1f218a8a65297d697a72b61ff ${recipe}/APKBUILD ./APKBUILD
RUN set -e; . ./APKBUILD; set -- $makedepends; test "$1" = "php84=8.4.29-r0"; shift; \
    apk add --no-cache alpine-sdk curl "$@"; \
    adduser -D -G abuild build; chown -R build:abuild /home/build
USER build
RUN set -e; . ./APKBUILD; mkdir -p /home/build/sources; \
    for f in $source; do case "$f" in \
      https://*) curl -fsSL --retry 3 "$f" -o "/home/build/sources/${f##*/}" ;; \
      *) curl -fsSL --retry 3 "$recipe/$f" -o "$f" ;; esac; done; \
    abuild -s /home/build/sources verify
# Compile without network access. APK signatures are local to this build.
RUN --network=none JOBS=6 MAKEFLAGS=-j6 abuild -s /home/build/sources -d -m clean unpack prepare build
RUN --network=none set -e; abuild-keygen -an; \
    abuild -s /home/build/sources -d -m -P /home/build/packages rootpkg; \
    mkdir /home/build/keys; cp "$HOME"/.config/abuild/*.rsa.pub /home/build/keys/; \
    rm "$HOME"/.config/abuild/*.rsa

FROM elabftw/elabimg:6.1.3@sha256:dbdc31dd835c7f54fd2872619f94d60a402a8265f537adc4421dbda847ec6c06 AS upstream
FROM upstream AS web-amd64
FROM upstream AS web-arm64
# Keep the original extension set and eLabFTW configuration. The image
# includes an extra copy of the CLI outside Alpine's package database.
RUN --network=none --mount=type=bind,from=php-packages,source=/home/build,target=/tmp/php-build \
    set -eu; modules="$(php -m)"; set --; \
    for pkg in $(apk info | grep -E '^php84($|-)' | grep -v '^php84-pecl-'); do \
      set -- "$@" "/tmp/php-build/packages/community/aarch64/$pkg-8.4.29-r0.apk"; \
    done; \
    apk --no-network --no-cache --repositories-file /dev/null --keys-dir /tmp/php-build/keys add "$@"; \
    ln -sf php84 /usr/bin/php; \
    rm -f /etc/php84/php.ini.apk-new /etc/php84/php-fpm.conf.apk-new; \
    test "$modules" = "$(php -m)"

FROM web-${TARGETARCH}
RUN --network=none php -r 'exit(PHP_VERSION === "8.4.29" ? 0 : 1);' \
    && php-fpm84 -v 2>&1 | grep -F 'PHP 8.4.29 '

COPY --chmod=755 container/start.sh /usr/local/bin/start-elabftw
COPY --chmod=755 container/prepare.sh /usr/local/bin/prepare-elabftw
COPY container/bootstrap.php /usr/local/lib/elabftw-bootstrap.php
COPY --chmod=755 container/prepare /etc/s6-overlay/s6-rc.d/entrypoint/up

# StartOS supplies a writable container root and /run.
ENV S6_READ_ONLY_ROOT=0

ENTRYPOINT ["/usr/local/bin/start-elabftw"]
