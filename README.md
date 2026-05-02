# Autonomous RAG Support Agent

![n8n](https://img.shields.io/badge/n8n-importable_workflow-ff6d5a)
![Supabase](https://img.shields.io/badge/Supabase-pgvector-3ecf8e)
![OpenAI](https://img.shields.io/badge/OpenAI-chat_%2B_embeddings-111827)
![License](https://img.shields.io/badge/license-MIT-2563eb)

An import-ready n8n workflow for a Telegram customer-support agent that retrieves verified business knowledge from Supabase pgvector, generates an answer with OpenAI, scores confidence, and escalates low-confidence requests instead of inventing answers.

The project is built as a reusable support automation template: bring your own Telegram bot, Supabase project, OpenAI credential, and knowledge base.

![Workflow preview](assets/workflow-preview.png)

## What It Does

- Receives customer questions from Telegram.
- Embeds each question with OpenAI embeddings.
- Retrieves relevant knowledge chunks from Supabase using pgvector.
- Generates a support answer with a strict JSON response contract.
- Scores confidence for every answer.
- Sends confident answers directly to the customer.
- Routes low-confidence or off-topic requests to an escalation message.
- Includes a sample ingestion path for seeding knowledge into Supabase.

## Architecture

```mermaid
flowchart LR
  A[Telegram message] --> B[OpenAI query embedding]
  B --> C[Supabase vector search]
  C --> D[Support context]
  D --> E[OpenAI support agent]
  E --> F[Parse JSON answer]
  F --> G{Confidence >= 0.7?}
  G -- yes --> H[Send answer to Telegram]
  G -- no --> I[Send escalation message]

  J[Manual ingest trigger] --> K[Sample knowledge]
  K --> L[OpenAI document embeddings]
  L --> M[Insert into Supabase documents]
```

## Tech Stack

| Layer | Tool | Purpose |
| --- | --- | --- |
| Workflow | n8n | Automation and routing |
| Chat channel | Telegram Bot API | Customer conversation interface |
| Vector database | Supabase Postgres + pgvector | Knowledge retrieval |
| Embeddings | OpenAI embeddings | Query and document vectors |
| LLM | OpenAI chat model | Support answer generation |
| Logic | n8n Code and IF nodes | JSON parsing and confidence routing |

## Repository Structure

```text
.
|-- README.md
|-- LICENSE
|-- .env.example
|-- assets/
|   `-- workflow-preview.png
|-- docs/
|   |-- SETUP.md
|   |-- WORKFLOW.md
|   |-- SUPABASE.md
|   `-- TROUBLESHOOTING.md
|-- scripts/
|   `-- validate-workflow.js
|-- supabase/
|   `-- schema.sql
|-- workflow/
|   |-- README.md
|   `-- autonomous-rag-support-agent.json
`-- .github/
    `-- workflows/
        `-- validate.yml
```

## Quick Start

1. Create a Telegram bot with BotFather.
2. Create a Supabase project and run [supabase/schema.sql](supabase/schema.sql).
3. Create n8n credentials for Telegram, Supabase, and OpenAI.
4. Import [workflow/autonomous-rag-support-agent.json](workflow/autonomous-rag-support-agent.json) into n8n.
5. Attach your credentials to the Telegram, Supabase, OpenAI Chat, and OpenAI Embeddings nodes.
6. Run the manual ingestion trigger once to seed sample knowledge.
7. Activate the Telegram trigger and send your bot a test question.

For the full walkthrough, see [docs/SETUP.md](docs/SETUP.md).

## Configuration

The public workflow template uses safe defaults:

| Setting | Default |
| --- | --- |
| Supabase table | `documents` |
| Match function | `match_documents` |
| Retrieval count | `3` |
| Confidence threshold | `0.7` |
| Chat model | `gpt-4o-mini` |

Update the system prompt and ingestion data for your business before using this in production.

## Validation

Run the local workflow validation:

```bash
node scripts/validate-workflow.js
```

GitHub Actions runs the same validation on every push and pull request.

## Security Notes

- Do not commit n8n credential exports, Telegram tokens, OpenAI keys, Supabase service-role keys, or real customer conversations.
- Keep Supabase service-role credentials only inside private n8n credentials.
- Enable RLS on public tables and use service credentials only from trusted server-side automation.
- Review the fallback/escalation language before going live.

## Documentation

- [Setup Guide](docs/SETUP.md)
- [Workflow Guide](docs/WORKFLOW.md)
- [Supabase Setup](docs/SUPABASE.md)
- [Troubleshooting](docs/TROUBLESHOOTING.md)

## Author

Built by **Abuzar Saleem**, AI and automation engineer.

- Email: contactbyabuzar@gmail.com
- LinkedIn: [Abuzar Saleem](https://www.linkedin.com/in/abuzar-saleem-907345386/)

## License

This project is released under the [MIT License](LICENSE).
