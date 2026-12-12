# Customer communications

## Local development

The web app and email worker use preview mode when the host in `APP_URL` is localhost, 127.x.x.x, 0.0.0.0 or ::1. Set `EMAIL_MODE=preview` explicitly for any other test host. Give the app and worker matching configuration. Isolate the Redis instance from production.

In preview mode, order notifications and other transactional messages create a redacted `JobRun` with the name `email.preview`. Campaigns create a `campaign.preview` row with the recipient count. These records omit addresses, message bodies and reset links. No external delivery is attempted. The support inbox stores the original conversation and marks preview replies. Local quote publication saves the quote and allows staff to copy its private link. A previewed campaign will never be sent by switching configuration.

Run the integration suite from the project root with Node 24 and a local PostgreSQL URL in `.env`.

```
node --env-file=.env --test tests/communications.test.mjs
```

The tests require permission to create and drop their own temporary schema. They refuse non-localhost database hosts, run the repository migrations in the isolated schema, use synthetic customers, force preview mode and remove the schema at completion.

## Workflows

- **Support** at `/admin/support` receives contact and refund forms. Team members can search, assign, change status, save internal notes or queue a reply. WhatsApp requests open the supplied phone number in WhatsApp. Closing a refund conversation does not issue a payment. Verify order ownership and handle funds separately.
- **Newsletter** at `/admin/newsletter` is available to owners and admins. Review a saved draft and the active subscriber count before queueing. The worker checks consent again before sending each message. Recipients use a personal unsubscribe link and confirm the change. Staff can opt out a subscriber in the Subscribers tab. Anonymous repeat signups cannot restore an opted-out address.
- **Quotes** at `/admin/quotes` create a USD quote from a custom request. Save a draft with scope, prices and expiry, then review it and publish. Publishing supersedes earlier open quotes. A customer who made a guest request must use the email link and sign in with the matching email address. The link sets a private cookie for one hour. The customer can reopen the original link to resume. Approval attaches a guest request to the account. Customers can return to `/account/quotes` to pay an approved quote by crypto.
- **Order emails** cover proof receipt, verification, rejection and delivery. Guest access still requires the checkout browser. Emails never contain the uploaded proof or dataset.
- **Password recovery** starts at `/forgot-password`. Existing password accounts can receive a one-hour, single-use link, limited to one request every ten minutes. Reset invalidates existing login sessions. The public response never discloses whether an account exists. Local preview does not return the link to the requester.

## Enabling delivery on a mail-enabled host

Configure the web process and worker with the same `APP_URL` (the public HTTPS origin), `DATABASE_URL`, `REDIS_URL`, and stable `AUTH_SECRET` of at least 32 characters. Changing the secret invalidates existing private quote and unsubscribe links. Keep credentials out of source control. Leave `EMAIL_MODE=preview` in place until delivery is intended.

Select one verified sender configuration. When multiple providers are configured, the transport uses this priority.

1. Postmark uses `POSTMARK_SERVER_TOKEN` and `POSTMARK_FROM_EMAIL`. It sends transactional mail on `outbound` and newsletters on `POSTMARK_BROADCAST_STREAM` (default `broadcast`).
2. SMTP2GO HTTP uses `SMTP2GO_API_KEY` and `SMTP_FROM`.
3. SMTP uses `SMTP_USER`, `SMTP_PASS`, `SMTP_HOST`, `SMTP_PORT` and `SMTP_FROM`. Defaults are `smtp.smtp2go.com` and port 587. Port 465 uses implicit TLS.

Use `SALES_NOTIFICATION_EMAIL` for internal custom request notifications. Set `CONTACT_TO_EMAIL` and `REFUND_TO_EMAIL` for the team inboxes. `TO_EMAIL` is a shared fallback. Customer replies go to the corresponding team mailbox. Incoming email replies are handled in that mailbox.

After applying the app migrations and configuring the provider, remove the preview override on the mail-enabled host, restart the web process and run `npm run worker:prod` with the same environment. Keep the worker running. Use the email-delivery queue and the `JobRun` table to check delivery attempts. A queued campaign indicates that jobs were submitted. Provider acceptance and final inbox delivery are separate. Inspect failed or interrupted batches before retrying to avoid duplicate messages.
