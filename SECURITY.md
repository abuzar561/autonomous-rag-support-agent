# Security Policy

## Supported Version

The `main` branch contains the maintained public workflow template.

## Reporting Security Issues

Do not open a public issue with secrets, customer conversations, private knowledge-base content, or credential exports. Contact the maintainer directly:

- Email: contactbyabuzar@gmail.com

## Credential Safety

Never commit:

- Telegram bot tokens
- OpenAI API keys
- Supabase service-role keys
- n8n credential exports
- private customer messages
- private business knowledge

If a secret is committed, rotate it immediately in the provider dashboard and remove it from repository history.

## Supabase Safety

The included schema enables RLS on the `documents` table. Use service-role credentials only inside trusted server-side systems such as n8n, and never expose them in a browser or public client.
