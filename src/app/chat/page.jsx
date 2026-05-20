'use client';
import React, { useEffect, useRef, useState } from "react";
import WelcomeScreen from "./welcome-screen";
import MessageItem from "./message-item";
import MessageInput from "./message-input";
import useChatStore from "@/store/useChatStore";

function page() {
  const chats = useChatStore(state => state.chats);
  const isLoading = useChatStore(state => state.isLoading);
  const scrollToBottomRef = useRef(null);

  useEffect(() => {
    scrollToBottomRef.current?.scrollIntoView({
      behavior: "smooth",
     });
  }, [chats]);
  return (
    <div className="bg-background flex flex-col h-screen items-center-safe">
      <div className="w-full sm:max-w-3xl max-w-md relative flex flex-col h-full">
        <div className="z-10 flex flex-col flex-1 py-5">
          {chats?.length == 0 ? (
            <WelcomeScreen />
          ) : (
            chats.map((currChat, index) => (
                <MessageItem key={currChat._id} currChat={currChat} />
            ))
          )}
          {isLoading && (
            <span className="inline-block h-4 w-4 rounded-full bg-foreground animate-pulse [animation-duration:0.5s]"></span>
          )}
        </div>
        <div ref={scrollToBottomRef} />
        <MessageInput />
      </div>
    </div>
  );
}

export default page;
