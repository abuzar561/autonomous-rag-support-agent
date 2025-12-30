# 🤖 Autonomous "Self-Healing" Customer Support RAG

An intelligent customer support agent that doesn't just hallucinate answers—it verifies them. Built using **n8n**, **Supabase (Vector Store)**, and **OpenAI**.

This project implements a **RAG (Retrieval-Augmented Generation)** architecture to answer user queries via Telegram. It features a "Confidence Check" mechanism that automatically escalates low-confidence queries to human agents, ensuring high-quality support.

## 🚀 Key Features

* **RAG Architecture:** Fetches real-time context from a custom knowledge base stored in Supabase.
* **Confidence Scoring:** The AI calculates a confidence score (0.0 - 1.0) for every answer.
* **Smart Routing:**
    * **High Confidence (>0.6):** AI replies instantly to the user.
    * **Low Confidence (<0.6):** AI apologizes and escalates the ticket to a human agent.
* **Strict Guardrails:** Custom prompting ensures the AI only answers on-topic questions (e.g., Cafe menu) and refuses off-topic queries (e.g., General knowledge).
* **Data Ingestion Pipeline:** A separate workflow to convert raw text/documents into Vector Embeddings.

## 🛠️ Tech Stack

* **Workflow Automation:** n8n
* **Vector Database:** Supabase (pgvector)
* **LLM & Embeddings:** OpenAI (GPT-4o / text-embedding-3-small)
* **Frontend/Chat:** Telegram Bot API
* **Logic:** JavaScript (Node.js in n8n Code Nodes)

## ⚙️ How It Works

1.  **User asks a question** on Telegram.
2.  **n8n** triggers and converts the text into **Vector Embeddings**.
3.  **Supabase** performs a similarity search to find relevant knowledge chunks.
4.  **Code Node** combines retrieved chunks into a single context.
5.  **AI Model** generates an answer and assigns a **Confidence Score**.
6.  **If/Else Logic** routes the response:
    * *Success:* Send answer to Telegram.
    * *Fail:* Send escalation alert.

## 📸 Workflow Preview
![alt text](image.png)