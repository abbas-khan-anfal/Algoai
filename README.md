Here’s a clean and professional **README.md** for your project:

---

# 🤖 AlgoAI

AlgoAI is a **Context-Aware RAG (Retrieval Augmented Generation) system** built for solving **Data Structures and Algorithms (DSA)** queries. It retrieves relevant context from a vector database and generates intelligent responses using LLMs. If no relevant context is found, it clearly responds that it has no information about the query.

---

## 🚀 Features

* ⚡ Built with **Next.js**
* 🧠 AI-powered responses using **OpenAI**
* 📚 Retrieval system using **Pinecone Vector Database**
* 🔗 RAG (Retrieval Augmented Generation) architecture
* 🧾 Context-aware answering system
* ❌ Graceful fallback when context is not found
* 🗂️ State management with **Zustand**
* 🧩 Modular and scalable architecture

---

## 🏗️ Tech Stack

* **Frontend / Framework:** Next.js
* **AI Models:** OpenAI API
* **Vector Database:** Pinecone
* **AI Orchestration:** LangChain
* **State Management:** Zustand
* **Backend Logic:** Next.js API routes

---

## 🧠 How It Works

1. User asks a DSA-related question
2. Query is embedded using OpenAI embeddings
3. Pinecone performs **similarity search**
4. Best matching context is retrieved
5. LangChain combines context + query
6. LLM generates final response
7. If no relevant match is found:

   > "I have no context about this problem."

---

## 📦 Installation

```bash
git clone https://github.com/abbas-khan-anfal/algoai.git
cd algoai
npm install
```

---

## 🔐 Environment Variables

Create a `.env.local` file in the root:

```env
OPENAI_API_KEY=your_openai_api_key
PINECONE_API_KEY=your_pinecone_api_key
PINECONE_INDEX=your_pinecone_index_name
PINECONE_ENVIRONMENT=your_pinecone_environment
```

---

## ▶️ Running the App

```bash
npm run dev
```

Then open:

```
http://localhost:3000
```

---

## 🧩 Project Architecture

```
/app
/components
/src
  ├── scripts/ingest.js (data ingestion)
  ├── app/chat/page.jsx (chat ui page)
  ├── app/api/ai/route.js (ai response api (RAG Pipeline))
  ├── store (zustand store)
```

---

## 🧪 RAG Behavior

* ✔️ High relevance → AI answers using retrieved context
* ✔️ Partial match → AI combines context + reasoning
* ❌ No match → returns fallback message

---

## 👨‍💻 Author

Built by **Abbas Khan**
Full Stack Developer | MERN | AI Enthusiast

If this repository helps you, please consider giving it a ⭐ star — I would really appreciate it.
