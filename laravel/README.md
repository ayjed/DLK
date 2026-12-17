# DLK Laravel edition

This is the PHP/MySQL runtime for the DLK site. The original Next.js implementation remains in the parent directory while migration and owner acceptance take place. The production server does not require Node.js, Next.js, npm, Redis, a queue worker or a cloud image service.

## Local development

- PHP 8.2+, Composer 2, MySQL 5.7+/8 or MariaDB 10.4+.
- Laravel 12 is locked to a PHP 8.2 dependency platform.
- From this directory, run `composer install`, copy `.env.example` to `.env`, set the MySQL connection, `php artisan key:generate`, and `php artisan migrate --seed`.
- Provision the first administrator with `php artisan dlk:admin admin@example.com`. Enter a strong password at the prompt. There is no built-in production password.
- Run `php artisan serve --port=3113`.

The initial seed imports 89 published products, their original images, category hierarchy, and the two existing press articles. Re-running the seeder does not overwrite subsequently edited product, category or blog records. Admins can publish/archive products, upload multiple product photos, edit categories, create/schedule/publish posts and review enquiry records. Existing product and category slugs are kept stable for SEO.

## Frontend build (developer computer)

From the parent repository, install the locked frontend dependencies and run `node laravel/scripts/build-frontend.cjs`. This locally compiles the original React interaction components and Tailwind CSS, exports the static Blade fragments and copies the existing image catalogue. PHP renders dynamic catalogue and press pages with current MySQL content and metadata. The compiled assets and locally hosted webfonts are included in this directory. There is no Node.js process in production.

The React header, search overlay, cart and scroll-controlled category stack are retained as browser components. The homepage and static content are server-rendered as Blade fragments, including original manufacturing and enquiry CSS effects. Public catalogue and blog contain server-rendered HTML and structured data.

## cPanel shared hosting

1. Confirm PHP 8.2 or newer in MultiPHP Manager, and enable PDO MySQL, Fileinfo, OpenSSL, Mbstring, XML, DOM and cURL. PHP must have permission to write `storage`, `bootstrap/cache`, and `public/uploads`. Keep PHP execution disabled for the uploads directory.
2. On the local development machine run `composer install --no-dev --optimize-autoloader`, then the frontend build above. Upload the Laravel app (including `vendor`, compiled assets and photos) outside the public web root, for example `/home/ACCOUNT/dlk-app`. Exclude `.env`, test files, local logs and local runtime state.
3. In cPanel, set the DLK domain's document root to `/home/ACCOUNT/dlk-app/public`. If the primary domain document root cannot be changed, copy only the contents of `public` into `public_html` and adjust the index.php bootstrap paths to the private application directory. Also call `$app->usePublicPath(__DIR__)` in that front controller before handling the request so uploaded media uses the actual document root. Never expose the entire Laravel application or `.env` under public_html.
4. Create a MySQL database and a database user in cPanel, assign database privileges, then set the production `.env` using the cPanel-prefixed database/user names. Set `APP_ENV=production`, `APP_DEBUG=false`, HTTPS `APP_URL`, and a unique `APP_KEY`. Keep `DLK_SEARCH_INDEXING=false` until the domain transition and final approval.
5. From cPanel Terminal (or an authorized SSH session), run `php artisan migrate --seed --force`, `php artisan dlk:admin admin@example.com`, and `php artisan optimize`. If Terminal/SSH is unavailable, a fresh seeded SQL export and admin user provisioned securely in a local MySQL environment may be imported via phpMyAdmin. Do not export the preview database or any synthetic enquiries. Generate the production APP_KEY locally with `php artisan key:generate --show` and paste it into the private environment file.
6. Configure cPanel SMTP via `MAIL_MAILER=smtp`, `MAIL_SCHEME`, `MAIL_HOST`, `MAIL_PORT`, `MAIL_USERNAME`, `MAIL_PASSWORD`, `MAIL_FROM_ADDRESS`, `MAIL_FROM_NAME`. Set `DLK_CONTACT_EMAIL` to the confirmed receiving mailbox. The database records enquiries even when SMTP is unavailable. Confirm real receipt and WhatsApp delivery with DLK before launch.
7. Verify analytics/privacy settings, admin login, product uploads, blog publishing, quote and contact forms, mobile navigation, schema, sitemap and HTTPS redirect on a staging hostname. Once approved, enable `DLK_SEARCH_INDEXING=true`, clear and rebuild config cache and submit the sitemap.
8. Back up the database and existing public files before replacing the current host. Roll back by restoring the former domain document root and old database/files if needed.

URLs are retained for product, category, collection, blog and company pages. Product prices are stored internally as optional values and never exposed publicly until DLK approves the price policy. The new public quote flow writes enquiry records before offering WhatsApp or email handoff. WhatsApp send confirmation remains with the customer.

## Product management

From **Admin → Products**, use **Add product** or open an existing product to edit it. To remove an item, open its edit page and select **Review deletion**, then **Delete product**. Deletion removes the item from the storefront, sitemap and admin list while retaining its database record and photos. Re-running the catalogue seeder preserves deletions. Apply `php artisan migrate --force` when updating an existing installation.

## Quotation workflow

Run `php artisan migrate --force` on an existing installation to add the quotation tables and enquiry assignment field. Keep the existing database and run the migration before directing staff to the updated inbox.

In **Admin → Enquiries**, open the enquiry reference to assign an administrator, add an internal note or prepare a quote. Enter each line's quantity and unit price in NGN. Include delivery, tax and payment terms explicitly where applicable. The saved quote shows the calculated total and validity date. The send button emails the saved version to the enquiry address using cPanel SMTP and sets the DLK contact mailbox as the reply address.

Staff record replies received by email, phone or WhatsApp as accepted, declined or revision requested. Prepare a new quotation for a revision so previous prices and responses remain available. If email delivery is unconfirmed, check cPanel mail logs and the customer’s receipt before sending a replacement. Internal notes remain in the admin, and the public catalogue remains quote-only.

## Tests

Run `php artisan test` after installing development dependencies. The suite uses an isolated SQLite temporary database to avoid changing the preview or production database. The local preview has separately been migrated and seeded on MariaDB.
