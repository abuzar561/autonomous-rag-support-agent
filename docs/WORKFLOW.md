# Workflow Guide

The workflow has two paths: support answering and knowledge ingestion.

## Support Answering Path

| Node | Purpose |
| --- | --- |
| Telegram Trigger | Receives customer messages |
| Query Embeddings OpenAI | Embeds the incoming question |
| Retrieve Support Context | Retrieves relevant chunks from Supabase |
| Generate Support Answer | Generates a strict JSON response |
| Telegram Conversation Memory | Keeps short conversation context |
| OpenAI Chat Model | Provides the chat model |
| Parse Agent Response | Parses and normalizes the JSON response |
| Confidence Above Threshold? | Routes high-confidence and low-confidence answers |
| Send Confident Answer | Sends verified answers |
| Send Escalation Message | Sends safe fallback messages |

## Knowledge Ingestion Path

| Node | Purpose |
| --- | --- |
| Manual Ingest Trigger | Starts ingestion manually |
| Seed Sample Knowledge | Provides starter knowledge chunks |
| Default Data Loader | Loads each chunk into document format |
| Ingestion Embeddings OpenAI | Embeds knowledge chunks |
| Insert Knowledge Documents | Stores chunks in Supabase |

## Confidence Routing

The default threshold is `0.7`.

- `confidence >= 0.7`: send the answer.
- `confidence < 0.7`: send escalation/fallback text.

## Customization Points

- Update `Seed Sample Knowledge` for your real business.
- Update the system prompt in `Generate Support Answer`.
- Adjust `topK` in `Retrieve Support Context`.
- Adjust the confidence threshold in `Confidence Above Threshold?`.
- Replace Telegram with another channel if your support team uses WhatsApp, Slack, or web chat.
