# Setup Guide

This guide walks through configuring the Autonomous RAG Support Agent in n8n.

## Prerequisites

- n8n Cloud or self-hosted n8n
- Telegram bot token from BotFather
- Supabase project
- OpenAI API key
- Supabase vector schema from `supabase/schema.sql`

## 1. Prepare Supabase

1. Open your Supabase project.
2. Go to the SQL editor.
3. Run `supabase/schema.sql`.
4. Confirm the `documents` table and `match_documents` function exist.

See [docs/SUPABASE.md](SUPABASE.md) for details.

## 2. Import the Workflow

1. Open n8n.
2. Import `workflow/autonomous-rag-support-agent.json`.
3. Save the workflow.

## 3. Connect Credentials

Attach credentials to:

| Node | Credential |
| --- | --- |
| Telegram Trigger | Telegram Bot API |
| Send Confident Answer | Telegram Bot API |
| Send Escalation Message | Telegram Bot API |
| Retrieve Support Context | Supabase API |
| Insert Knowledge Documents | Supabase API |
| Query Embeddings OpenAI | OpenAI API |
| Ingestion Embeddings OpenAI | OpenAI API |
| OpenAI Chat Model | OpenAI API |

## 4. Customize Business Knowledge

Open the `Seed Sample Knowledge` node and replace the example text with real support knowledge:

- product or service descriptions
- hours and contact policy
- pricing and plan rules
- refund or cancellation policy
- escalation instructions

## 5. Seed the Vector Store

Run `Manual Ingest Trigger` once. This inserts the configured knowledge into the Supabase `documents` table.

## 6. Test Telegram Support

Send a message to the Telegram bot. The workflow should:

1. Retrieve matching support context.
2. Generate a JSON answer with confidence.
3. Send a direct answer when confidence is high.
4. Send the escalation message when confidence is low.

## 7. Activate

After testing, activate the Telegram workflow in n8n.
