# Workflow Import

Import `autonomous-rag-support-agent.json` into n8n.

## Required Credentials

Attach your own credentials after import:

| n8n node type | Credential |
| --- | --- |
| Telegram Trigger and Telegram send nodes | Telegram Bot API |
| Supabase Vector Store nodes | Supabase API |
| OpenAI Chat Model | OpenAI API |
| OpenAI Embeddings nodes | OpenAI API |

## Before Activation

1. Run `supabase/schema.sql` in your Supabase SQL editor.
2. Attach credentials to every credential-dependent node.
3. Update the sample knowledge in `Seed Sample Knowledge`.
4. Run `Manual Ingest Trigger` once.
5. Test with a Telegram message.
6. Activate the workflow after the test succeeds.

The workflow export is sanitized and intentionally does not include private credentials.
