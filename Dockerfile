FROM elabftw/elabimg:6.1.2@sha256:71cb56594c869430c2ae78d9a7facb766ad2a73fc815bc1742a7c81235a71b68

COPY --chmod=755 container/start.sh /usr/local/bin/start-elabftw
COPY --chmod=755 container/prepare.sh /usr/local/bin/prepare-elabftw
COPY container/bootstrap.php /usr/local/lib/elabftw-bootstrap.php
COPY --chmod=755 container/prepare /etc/s6-overlay/s6-rc.d/entrypoint/up

# StartOS supplies a writable container root and /run.
ENV S6_READ_ONLY_ROOT=0

ENTRYPOINT ["/usr/local/bin/start-elabftw"]
