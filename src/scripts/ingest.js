import dotenv from 'dotenv';
dotenv.config({ path: '.env.local' });
import { PDFLoader } from "@langchain/community/document_loaders/fs/pdf";
import { RecursiveCharacterTextSplitter } from "@langchain/textsplitters";
import { OpenAIEmbeddings } from "@langchain/openai";
import { Pinecone as PineconeClient } from "@pinecone-database/pinecone";
import { PineconeStore } from "@langchain/pinecone";

const filePath = "./public/dsapdf.pdf";

const main = async () => {
  try {
    // load file
    const loader = new PDFLoader(filePath);
    const pdfDocs = await loader.load();
    console.log("PDF loaded successfully ✅");

    // convert pdf to chunks
    const splitter = new RecursiveCharacterTextSplitter({
      chunkSize: 500,
      chunkOverlap: 100,
    });
    // note : for large pdf keep chunkSize : 1000 and chunkOverlap : 200, Recommended

    const chunkedPdf = await splitter.splitDocuments(pdfDocs);
    console.log("PDF split into chunks ✅");

    const embeddings = new OpenAIEmbeddings({
      model: "text-embedding-3-small",
    });

    console.log("PDF embeddings are creating and loading to pinecone DB...wait...🟢");

    const pinecone = new PineconeClient();
    const pineconeIndex = pinecone.Index(process.env.PINECONE_INDEX);
    const vectorStore = await PineconeStore.fromDocuments(
      chunkedPdf,
      embeddings,
      {
        pineconeIndex,
        maxConcurrency: 5,
      },
    );
    console.log("Docs successfully indexed in Pinecone ✅");
  } catch (error) {
    console.log("Error storing docs in Pinecone: ❌", error?.message);
  }
};
main();