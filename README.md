# Daybook — personal workflow demo

Daybook is an adapted portfolio demo of a personal dashboard. It brings three related workflows into one fictional workspace: outreach automation, a central brain, and job applications. It is a deliberately simplified, independent implementation, not a production system or an exact copy of one. Every person, company, message, and activity included here is invented.

## Run locally

No installation, account, credentials, or environment variables are required. Open `index.html` in a modern browser, or serve this folder with `python3 -m http.server 8000` and visit `http://localhost:8000`.

Changes are stored in this browser's local storage. To reset the demo, clear the site's local storage (or remove the `daybook-demo-v1` key in browser developer tools). Storage may behave differently when opening a file directly; use the local server if changes do not persist.

## Workflows

- **Overview:** See fictional campaign, follow-up, memory, and application counts alongside recent local activity.
- **Outreach:** Review a sample sequence and draft, pause or resume a campaign, and simulate advancing a contact through its steps. No real automation runs, and no message is sent or scheduled.
- **Central brain:** Add and remove notes, create a draft from a fixed template using a saved note, and edit and save it. This demonstrates the memory-to-draft flow; it does not call an AI model.
- **Job applications:** Track fictional opportunities, add a role, and move it through a simple pipeline. Moving a stage does not submit an application.

## Integrations and data

All functionality runs locally in the browser. Browser local storage stands in for a database, and the example sequence and template stand in for automation and AI. There are no network calls, external assets, accounts, background workers, or live integrations. LinkedIn, email, job boards, AI providers, Stripe, Supabase, and Slack are not connected. The demo cannot send messages, charge cards, or modify real customer records. Do not enter sensitive information into a public demonstration.

## Portfolio repository

This demo is maintained separately from the original project and does not include its Git history or environment files. Review any future changes and assets for secrets and private information before publishing them.
