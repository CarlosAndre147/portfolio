# Publishing

[Leia em português](publishing.pt-BR.md)

Everything that lands on `main` goes live without a manual step.

1. [`publish.yml`](../.github/workflows/publish.yml) builds the image, starts a container from it and requests a few pages. If any of them fails to respond, publishing stops there.
2. The image goes to GHCR with two tags, `latest` and the commit hash.
3. Every two minutes the server runs [`update.sh`](../infra/update.sh). If there is a new image, it replaces the container and waits for it to become healthy.
4. If the new image does not come up within 90 seconds, the previous one returns. The rejected image is written down, and the server does not try it again until another one comes out.

Changes that only touch `docs/`, `infra/` or the Markdown files at the root do not trigger publishing. The projects are Markdown too, and a change to them publishes the site.

## Variables

They are set as repository variables on GitHub and go into the image build. They are public EmailJS keys, which show up in the browser code anyway.

| Variable | Use |
|---|---|
| `PUBLIC_EMAILJS_SERVICE_ID` | Email service |
| `PUBLIC_EMAILJS_TEMPLATE_ID` | Message template |
| `PUBLIC_EMAILJS_PUBLIC_KEY` | Public key of the account |

## What stays on the server

The contents of `infra/` live in `/opt/portfolio`. A change there has to be copied to the server by hand.

The container publishes no port. The Cloudflare tunnel reaches it through a Docker network that both of them share.

To see what happened in the last update:

```bash
journalctl -u portfolio.service -n 50
```

## Going back to an earlier version

The usual way is to revert the commit on `main`, which publishes the earlier version within a few minutes.
