# Supabase Setup

This project uses Supabase Postgres with pgvector through n8n's Supabase Vector Store node.

## Schema

Run:

```sql
\i supabase/schema.sql
```

Or paste the contents of `supabase/schema.sql` into the Supabase SQL editor.

The schema creates:

- the `vector` extension
- a `documents` table
- an HNSW vector index
- a `match_documents` function
- RLS enabled on `documents`

## Embedding Dimensions

The schema uses `vector(1536)`, which matches OpenAI `text-embedding-3-small` embeddings.

If you choose a different embedding model, update the vector dimension in:

- `documents.embedding`
- `match_documents(query_embedding ...)`

## n8n Settings

Use these defaults in the Supabase Vector Store nodes:

| Setting | Value |
| --- | --- |
| Table Name | `documents` |
| Query Name | `match_documents` |
| Top K | `3` for retrieval, adjust as needed |

## Credential Safety

Use a server-side Supabase credential in n8n. Do not expose service-role keys in frontend code.

## References

- [Supabase pgvector guide](https://supabase.com/docs/guides/database/extensions/pgvector)
- [n8n Supabase Vector Store documentation](https://docs.n8n.io/integrations/builtin/cluster-nodes/root-nodes/n8n-nodes-langchain.vectorstoresupabase/)
