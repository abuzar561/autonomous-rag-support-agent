# Contributing

Thanks for improving this support-agent template.

## Useful Contributions

- Improve the n8n workflow template.
- Add tested knowledge-ingestion patterns.
- Improve Supabase schema/indexing guidance.
- Add safer escalation or moderation flows.
- Document real troubleshooting cases.

## Development Workflow

1. Create a branch from `main`.
2. Make workflow or documentation changes.
3. Run:

```bash
node scripts/validate-workflow.js
```

4. Import the workflow into a test n8n instance.
5. Open a pull request with what changed, why it changed, and how it was tested.

## Security Rules

Do not commit Telegram bot tokens, OpenAI API keys, Supabase service-role keys, n8n credential exports, customer messages, or private knowledge-base content.
