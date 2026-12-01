# Production monitoring

Configure two Cloudflare HTTPS health checks on melanotan-2.com, one for / and one for /protocol/. Use GET, require status 200 and check for the page H1 text. Allow redirects only to the canonical path. Use a five-minute interval and notify the site maintainer after two failed probes and on recovery. Select the maintainer’s verified email in Cloudflare Notifications.

Production currently serves through Vercel. For a 404 spike alert, aggregate production request logs by status over 15 minutes. Notify the same maintainer when at least 20 requests and more than 5% of requests return 404. Include the most requested missing paths and referrers. These are proposed initial thresholds. Configure the log alert on the provider that sees all production traffic.

GitHub Actions runs site checks on pull requests and every Monday. The daily Affiliate destination workflow follows the configured referral URL and fails on a homepage, an unexpected host or a path other than an MT-2 product. Enable failed Actions email notifications for the maintainer of the scheduled workflows. Both workflows support manual runs. Confirm the destination with the supplier before changing referral configuration.
