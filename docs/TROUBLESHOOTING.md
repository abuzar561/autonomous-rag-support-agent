# Troubleshooting

## Telegram Trigger Does Not Fire

Check:

- The Telegram credential is connected.
- The bot token is valid.
- The workflow is active.
- No other webhook is already using the same bot token.

## Supabase Retrieval Returns No Context

Check:

- `supabase/schema.sql` was run successfully.
- `Manual Ingest Trigger` was run at least once.
- The `documents` table has rows.
- The embedding model dimensions match the `vector(1536)` schema.
- The Supabase node uses table `documents` and query `match_documents`.

## OpenAI Embeddings Fail

Check:

- OpenAI credential is connected.
- The account has API credits.
- The embedding model matches your Supabase vector dimensions.

## Agent Sends Escalation Too Often

Try:

- Add better knowledge chunks.
- Increase `topK` from `3` to `5`.
- Improve the system prompt for your domain.
- Lower the confidence threshold slightly after testing.

## Agent Hallucinates

Try:

- Make the system prompt stricter.
- Keep the confidence threshold high.
- Ensure support facts are present in Supabase.
- Add a moderation or human-review step before sending answers.

## JSON Parsing Fails

The `Parse Agent Response` node strips common Markdown code fences and falls back to escalation when parsing fails. If this happens often, use a stronger model or make the output contract stricter.
