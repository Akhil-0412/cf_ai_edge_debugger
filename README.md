# AI Edge Debug Assistant

An AI-powered, stateful developer assistant built on Cloudflare to help diagnose HTTP, CDN, and web infrastructure issues at the edge.

This project was built as part of Cloudflare’s AI-powered application assignment and demonstrates the use of Workers AI, Durable Objects, and Cloudflare Pages.

---

## What It Does

- Accepts developer questions about HTTP errors and infrastructure issues via a chat UI
- Uses an LLM (Cloudflare Workers AI) to explain errors and suggest debugging steps
- Persists conversation data using Durable Objects for stateful behavior
- Runs entirely on Cloudflare’s global edge network

---

## Architecture

- **Cloudflare Workers** – Request handling and orchestration  
- **Workers AI (Llama 3.1)** – LLM inference at the edge  
- **Durable Objects** – Conversation memory / state  
- **Cloudflare Pages** – Minimal chat UI for user interaction  

---

## Features

- AI-powered explanations for HTTP status codes (e.g. 502, 522, 404, 402)
- Focus on edge, proxy, and infrastructure-level debugging
- Stateful memory using Durable Objects
- Deployed and accessible globally

---

## Live Demo

### Chat UI
Use this to interact with the assistant: https://cf-ai-edge-debugger-ui.pages.dev


---

## Running Locally

```bash
npm install
npx wrangler dev
