FROM elabftw/elabimg:6.1.3@sha256:dbdc31dd835c7f54fd2872619f94d60a402a8265f537adc4421dbda847ec6c06

COPY --chmod=755 container/start.sh /usr/local/bin/start-elabftw
COPY --chmod=755 container/prepare.sh /usr/local/bin/prepare-elabftw
COPY container/bootstrap.php /usr/local/lib/elabftw-bootstrap.php
COPY --chmod=755 container/prepare /etc/s6-overlay/s6-rc.d/entrypoint/up

# StartOS supplies a writable container root and /run.
ENV S6_READ_ONLY_ROOT=0

ENTRYPOINT ["/usr/local/bin/start-elabftw"]
