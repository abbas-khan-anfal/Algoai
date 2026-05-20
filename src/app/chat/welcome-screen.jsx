'use client';
import useMessageHook from "@/hooks/useMessageHook";
import useChatStore from "@/store/useChatStore";
import React from "react";

function WelcomeScreen() {

  const setPrompt = useChatStore(state => state.setPrompt);
  const { submitMessageHandler } = useMessageHook();

  const submitMessage = (userPrompt) => {
    submitMessageHandler(undefined, userPrompt);
  }

  return (
    <div className="flex flex-1 flex-col justify-center">
      <div className="flex flex-col justify-center items-center gap-5">
        <h1 className="text-4xl font-medium mb-2 text-blue-500">AlgoAI</h1>
        <h1 className="text-2xl text-foreground font-medium">
          Welcome Back! What Can I Help You With?
        </h1>
        <div className="flex flex-wrap gap-2 justify-center">
          <button onClick={() => submitMessage("What is binary search?")} className="py-1 px-3.5 text-muted-foreground bg-muted rounded-md cursor-pointer">
            What is binary search?
          </button>
          <button onClick={() => submitMessage("What is algorithm?")} className="py-1 px-3.5 text-muted-foreground bg-muted rounded-md cursor-pointer">
            What is algorithm?
          </button>
          <button onClick={() => submitMessage("Explain queue and stack data structure")} className="py-1 px-3.5 text-muted-foreground bg-muted rounded-md cursor-pointer">
            Explain queue and stack data structure.
          </button>
          <button onClick={() => submitMessage("What is insertion sort?")}    className="py-1 px-3.5 text-muted-foreground bg-muted rounded-md cursor-pointer">
            What is insertion sort?
          </button>
        </div>
      </div>
    </div>
  );
}

export default WelcomeScreen;
