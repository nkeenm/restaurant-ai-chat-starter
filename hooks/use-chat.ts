"use client";

import { useState, useCallback } from 'react';

export function useChat() {
  const [isChatOpen, setIsChatOpen] = useState(false);

  const openChat = useCallback(() => {
    setIsChatOpen(true);
  }, []);

  const closeChat = useCallback(() => {
    setIsChatOpen(false);
  }, []);

  const toggleChat = useCallback(() => {
    setIsChatOpen(prev => !prev);
  }, []);

  return {
    isChatOpen,
    openChat,
    closeChat,
    toggleChat,
  };
}