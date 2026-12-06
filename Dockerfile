FROM elabftw/elabimg:6.1.1@sha256:b009861b7162f83f6edb556eef84e040ff54fed0c7b06e608c6bb2edb101570d

COPY --chmod=755 container/start.sh /usr/local/bin/start-elabftw
COPY --chmod=755 container/prepare.sh /usr/local/bin/prepare-elabftw
COPY container/bootstrap.php /usr/local/lib/elabftw-bootstrap.php
COPY --chmod=755 container/prepare /etc/s6-overlay/s6-rc.d/entrypoint/up

# StartOS supplies a writable container root and /run.
ENV S6_READ_ONLY_ROOT=0

ENTRYPOINT ["/usr/local/bin/start-elabftw"]
