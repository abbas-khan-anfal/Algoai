'use client';
import useChatStore from '@/store/useChatStore';
import axios from 'axios';
import React from 'react'

function useMessageHook() {
  
    const prompt = useChatStore(state => state.prompt);
    const setPrompt = useChatStore(state => state.setPrompt);
    const chats = useChatStore(state => state.chats);
    const addChat = useChatStore(state => state.addChat);
    const addToChatAsChunks = useChatStore(state => state.addToChatAsChunks);
    const setIsLoading = useChatStore(state => state.setIsLoading);

    const submitMessageHandler = async (e, userPrompt = prompt) => {
        if(e) e.preventDefault();
        if(!userPrompt || userPrompt.trim() == "") return;
        setIsLoading(true);
        const userMsg = {from : 'user', content : userPrompt};
        const aiMsg = {from : 'ai', content : ""};
        addChat(userMsg);
        addChat(aiMsg);
        const userMessage = userPrompt;
        setPrompt("");
        const history = chats.length > 0 ? chats.slice(-5).map(chat => `${chat.from}: ${chat.content}`).join('\n') : "";
        try
        {
            const res = await fetch('/api/ai',{
                headers : {
                    'Content-Type' : 'application/json'
                },
                method : 'POST',
                body : JSON.stringify({prompt : userMessage, history})
            });
            // get reader
            const reader = res.body.getReader();

            const decoder = new TextDecoder();

            let aiText = "";
            while(true)
            {
                const {done, value} = await reader.read();
                if(done) break;
                const chunk = decoder.decode(value);
                aiText += chunk;
                addToChatAsChunks(chunk);
            }
        }
        catch(error)
        {
            console.log(error?.message);
        }
        finally
        {
            setIsLoading(false);
        }
    }

    return {
        submitMessageHandler
    }
}

export default useMessageHook