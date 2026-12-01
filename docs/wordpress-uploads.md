# WordPress media library

Images and documents from the old WordPress site live outside git. Page JSON links to them with root-relative paths, keeping WordPress's year/month folders, for example `/wp-content/uploads/2024/03/photo.jpg`.

## Where the files are

| Where | Folder | Served by |
| --- | --- | --- |
| Your computer | `public/wp-content/uploads/` (ignored by git and Docker) | the Next.js dev server |
| The server | `/var/www/toynbee/uploads/` | nginx, mounted read-only at `/var/www/uploads` (see `docker-compose.yml` and the `location /wp-content/uploads/` blocks in `nginx.conf`) |

nginx answers `/wp-content/uploads/` requests itself, so the files never go into the Next.js Docker image and deploys stay small. On staging, the same password and `noindex` header apply to these files as to the rest of the site.

## Uploading to the server

Copy the local folder to the server. Uploading again only sends new or changed files:

```bash
rsync -avz --progress public/wp-content/uploads/ youruser@yourserver:/var/www/toynbee/uploads/
```

The first time, recreate the nginx container after the deploy that adds the new mount (the deploy workflow already does this). Then check the config and request one file:

```bash
docker exec toynbee-nginx nginx -t
docker exec toynbee-nginx ls /var/www/uploads/2024
```

If `/var/www/toynbee/uploads` doesn't exist when nginx starts, Docker creates an empty folder there and every file returns 404 until you upload.

## Adding a file

1. Put the file in `public/wp-content/uploads/<year>/<month>/` locally. Keep images 2000px wide or smaller.
2. Link to it in the page JSON as `/wp-content/uploads/<year>/<month>/<file>`.
3. Run the rsync command above, then deploy the page change.

Files the pages link to that weren't in the WordPress backup are listed in `docs/wordpress-uploads-missing.md`.
