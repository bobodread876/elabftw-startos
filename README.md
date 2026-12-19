# eLabFTW on StartOS

eLabFTW is an electronic lab notebook for experiments, research resources and attachments. This package runs the upstream web application with a private MySQL database.

## Table of Contents

- [Image and Container Runtime](#image-and-container-runtime)
- [Volume and Data Layout](#volume-and-data-layout)
- [File Models](#file-models)
- [Dependencies](#dependencies)
- [Network Access and Interfaces](#network-access-and-interfaces)
- [Installation and First-Run Flow](#installation-and-first-run-flow)
- [Actions](#actions)
- [Tasks](#tasks)
- [Health Checks](#health-checks)
- [Backups and Restore](#backups-and-restore)
- [Limitations and Differences](#limitations-and-differences)
- [Quick Reference for AI Consumers](#quick-reference-for-ai-consumers)

## Image and Container Runtime

The package pins the upstream eLabFTW and MySQL images by digest and supports x86_64 and aarch64. The application runs under the upstream non-root user. Its startup hooks initialize and upgrade the schema using eLabFTW's own commands. The package creates the first administrator through eLabFTW's user model before nginx begins serving.

The official 6.1.3 ARM64 image still contains PHP 8.4.28. For that architecture the build uses [Alpine 3.25’s PHP 8.4.29 recipe](https://github.com/alpinelinux/aports/commit/abdc84a1f1bccd4c68832ca4f4faf648b606066a) and keeps the same modules. Both builds check the command-line and web runtimes before packaging.

## Volume and Data Layout

| Volume | Contents |
| --- | --- |
| `database` | MySQL data and database accounts |
| `uploads` | Files and images attached to experiments and resources |
| `exports` | Files exported from eLabFTW |
| `startos` | Package settings, database credentials and application encryption key |

## File Models

The private `startos/store.json` file contains both settings and generated credentials. It is restored with the data volumes.

StartOS generates the application and database secrets. **Configure notebook** sets the time zone, attachment size limit and PHP worker count. **Set primary URL** chooses the StartOS address used in links and notifications. Manage teams, invitations, email, authentication providers and integrations in eLabFTW's Sysadmin panel.

## Dependencies

MySQL ships within this package.

## Network Access and Interfaces

**Lab notebook** is the HTTPS web interface. StartOS manages the client-facing HTTPS certificate. MySQL listens on the service's private loopback interface and has no published port.

## Installation and First-Run Flow

Run **Set up administrator** in StartOS and save the email and password. Start the service, open **Lab notebook**, then sign in. The initial password is hashed before saving the setup state. Once the account is created, manage it in eLabFTW.

## Actions

- **Set up administrator** creates the initial account.
- **Configure notebook** changes time zone, attachment limit and PHP workers.
- **Set primary URL** selects an HTTPS address from those assigned by StartOS.

## Tasks

StartOS asks for administrator credentials before the first start.

## Health Checks

StartOS checks that MySQL has opened its private port before starting the web application. The web interface readiness check follows eLabFTW's initialization and schema update.

## Backups and Restore

StartOS backs up the stopped service's MySQL data, uploads, exports and settings together. Restore from the StartOS backup menu. The restored install retains accounts and the encryption key. Review the primary URL if you move to another server. Files kept in external storage are covered by that storage's backup.

## Limitations and Differences

This package includes MySQL and uses local attachment storage by default. eLabFTW integrations that need external services must be configured in the app. The optional OpenCloning and Redis containers are separate from the notebook package.


## Quick Reference for AI Consumers

```yaml
package_id: elabftw
image: elabftw/elabimg
architectures: [x86_64, aarch64]
subcontainers: [mysql, web]
volumes:
  database: /var/lib/mysql
  uploads: /var/lib/elabftw/uploads
  exports: /var/lib/elabftw/exports
  startos: null
file_models: [startos/store.json]
startos_managed_env_vars:
  - DB_HOST
  - DB_NAME
  - DB_USER
  - DB_PASSWORD
  - SECRET_KEY
  - SITE_URL
  - PHP_TIMEZONE
  - MAX_UPLOAD_SIZE
  - PHP_MAX_CHILDREN
dependencies: none
interfaces:
  web: { type: ui, port: 8080 }
actions: [set-up-administrator, configure-notebook, set-primary-url]
tasks:
  - { action: set-up-administrator, severity: critical }
health_checks: [mysql, web]
```
