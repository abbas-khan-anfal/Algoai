'use client';
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import useMessageHook from "@/hooks/useMessageHook";
import useChatStore from "@/store/useChatStore";
import { SendHorizonal } from "lucide-react";
import React from "react";

function MessageInput() {

  const prompt = useChatStore(state => state.prompt);
  const setPrompt = useChatStore(state => state.setPrompt);
  const { submitMessageHandler } = useMessageHook();

  return (
    <div className="sticky bottom-0 left-0 bg-background z-20 mb-2">
      <form onSubmit={submitMessageHandler} className="text-end border-1 border-blue-500 bg-muted rounded-md p-2 focus-within:outline-2 mb-1">
        <Textarea
          placeholder="Ask something..."
          className="overflow-y-auto !bg-transparent max-h-[120px] !border-none !ring-0 !outline-0 resize-none !text-base"
          rows={1}
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
        />
        <Button
          size="icon"
          type="submit"
          className="cursor-pointer rounded-full p-4 text-blue-500"
          disabled={!prompt || prompt.trim() === ''}
        >
          <SendHorizonal />
        </Button>
      </form>
      <p className="text-[12px] text-muted-foreground text-center">
        Ai can make mistakes. Check important info
      </p>
    </div>
  );
}

export default MessageInput;
