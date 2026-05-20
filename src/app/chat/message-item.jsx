'use client';
import useChatStore from "@/store/useChatStore";
import React, { useEffect } from "react";

import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import rehypeHighlight from 'rehype-highlight';
import 'highlight.js/styles/github-dark.css';


function MessageItem({ currChat }) {
  if(!currChat) return;

  const isLoading = useChatStore(state => state.isLoading);

  return (
    <>
    {
      currChat?.from == "user"
      ?
      (
        <div className={`mt-5 flex justify-end`}>
          <div className={`text-foreground bg-muted rounded-md p-3 text-justify w-full max-w-md`}>
            <p className="text-base font-medium">
              {currChat?.content} 
            </p>
          </div>
        </div>
      )
      :
      (
        <div className={`mt-5 flex justify-start ${isLoading ? "" : "border-b border-b-muted"}`}>
          <div className={`text-foreground rounded-sm mb-2.5`}>
            <p className="text-base font-medium">
              <ReactMarkdown
                remarkPlugins={[remarkGfm]}
                rehypePlugins={[rehypeHighlight]}
              >
                {currChat?.content}
              </ReactMarkdown>
              {/* hello world */}
            </p>
          </div>
        </div>
      )
    }
    </>
  );
}

export default MessageItem;
