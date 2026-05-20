import { NextResponse } from "next/server";
import { OpenAIEmbeddings } from "@langchain/openai";
import { Pinecone as PineconeClient } from "@pinecone-database/pinecone";
import { PineconeStore } from "@langchain/pinecone";
import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

const embeddings = new OpenAIEmbeddings({
  model: "text-embedding-3-small",
});

const pc = new PineconeClient();
const pineconeIndex = pc.Index(process.env.PINECONE_INDEX);

const queryTransformer = async (question, history) => {
  const res = await openai.chat.completions.create({
    model: "gpt-5-nano-2025-08-07",
    messages: [
      {
        role: "system",
        content: `
          You are a query rewriting expert. Based on the provided chat history, rephrase the "Follow Up user Question" into a complete, standalone question that can be understood without the chat history.
          Only output the rewritten question and nothing else.
          keep the question short, concise and clean
          If question asks "what is X", prioritize definition sections.
        `,
      },
      {
        role: "user",
        content: `
          Question : ${question}
          Chat History : ${history}
          `,
      },
    ],
  });
  return res.choices[0].message.content;
};

export async function POST(req) {
  try {
    const { prompt, history } = await req.json();
    if (!prompt || prompt.trim() == "") {
      return NextResponse.json(
        {
          message: "Something went wrong",
        },
        { status: 400 },
      );
    }

    const finalQuery = await queryTransformer(prompt, history);

    const vectorStore = await PineconeStore.fromExistingIndex(embeddings, {
      pineconeIndex,
    });

    const result = await vectorStore.similaritySearchWithScore(finalQuery, 10);

    const filterdWithScore = result.filter(([doc, score]) => score > 0.45);

    const context = filterdWithScore
      .map(([doc, score]) => doc.pageContent)
      .join("\n\n----\n\n");


    const finalContext = context?.trim() || "No relevant context found.";

    const stream = await openai.chat.completions.create({
      model: "gpt-5-nano-2025-08-07",
      messages: [
        {
          role: "system",
          content: `
                    You have to behave like a Data Structure and Algorithm Expert.
                    You will be given a context of relevant information and a user question.
                    Your task is to answer the user's question based ONLY on the provided context.
                    Answer ONLY from context.
                      If context is insufficient, try to explain using what is available.
                      If nothing relevant exists, say you cannot find it."
                    Keep your answers short and clear, concise, and educational.`,
        },
        {
          role: "user",
          content: `
          Question : ${finalQuery}
          --- Context : ${finalContext}
          `,
        },
      ],
      stream: true,
    });

    const encoder = new TextEncoder();
    const readableStr = new ReadableStream({
      async start(controller) {
        for await (const chunk of stream) {
          if (chunk) {
            const token = chunk.choices[0]?.delta?.content;
            if (token) {
              controller.enqueue(encoder.encode(token));
            }
          }
        }
        controller.close();
      },
    });

    return new NextResponse(readableStr, {
      headers: {
        "Content-Type": "text/event-stream",
      },
    });
  } catch (err) {
    return NextResponse.json(
      {
        message: `Something went wrong, Error: ${err.message}`,
      },
      { status: 500 },
    );
  }
}
