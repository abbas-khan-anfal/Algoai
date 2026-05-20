import { create } from "zustand";

const useChatStore = create((set) => ({
    prompt : "",
    setPrompt : (prompt) => set({prompt}),
    chats : [],
    addChat : (chat) => set((state) => ({chats : [...state.chats, chat]})),
    // update last chat for streaming text
    addToChatAsChunks : (newChunk) => set((state) => {
        const updatedChats = [...state.chats];
        const lastIndex = updatedChats.length - 1;
        updatedChats[lastIndex] = {
            ...updatedChats[lastIndex],
            content : updatedChats[lastIndex].content + newChunk
        }
        return {
            chats : updatedChats
        }
    }),
    clearChats : () => set({chats : []}),
    isLoading : false,
    setIsLoading : (isLoading) => set({isLoading}),
}));

export default useChatStore;