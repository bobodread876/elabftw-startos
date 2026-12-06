# Updating upstream

1. Find the stable eLabFTW release and its official `elabftw/elabimg` image. Verify the ARM64 and x86_64 image manifests, then update the tag and index digest in the Dockerfile.
2. Check upstream changes to the rootless container, entrypoint and first-account installer. Test a clean start and an upgrade with an existing notebook and attachments.
3. When updating MySQL, verify the upstream compatibility and backup notes, then update the tag and digest in Dockerfile.mysql. Run a fresh StartOS restore with the database and uploaded files.
4. Set the package version and translations in `startos/versions/current.ts`. Build and test both architectures.
