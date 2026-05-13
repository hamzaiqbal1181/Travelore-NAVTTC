import { useState, useCallback, useRef } from "react";
import { sendChatMessage, clearChatSession } from "../services/api";
import { saveChatMessage, loadChatHistory } from "../services/firebase";

// ── Main Hook ──────────────────────────────────────────────────
const useChat = (sessionId) => {
  const [messages,    setMessages]    = useState([]);
  const [loading,     setLoading]     = useState(false);
  const [historyLoad, setHistoryLoad] = useState(false);
  const [error,       setError]       = useState(null);
  const abortRef = useRef(false);

  // ── Format history for API ─────────────────────────────────
  const getApiHistory = useCallback((msgs) => {
    return msgs
      .filter((m) => !m.error)
      .slice(-6)                   // last 6 turns only
      .map((m) => ({
        role:    m.role,
        content: m.content,
      }));
  }, []);

  // ── Load chat history from Firebase ───────────────────────
  const loadHistory = useCallback(async () => {
    if (!sessionId) return;
    setHistoryLoad(true);
    try {
      const history = await loadChatHistory(sessionId);
      if (history.length > 0) {
        const formatted = history.map((h) => ({
          role:      h.role,
          content:   h.message,
          timestamp: h.timestamp?.toDate?.()?.toISOString() || new Date().toISOString(),
        }));
        setMessages(formatted);
      }
    } catch (err) {
      console.error("Failed to load chat history:", err);
    } finally {
      setHistoryLoad(false);
    }
  }, [sessionId]);

  // ── Send a message ─────────────────────────────────────────
  const sendMessage = useCallback(async (text) => {
    if (!text?.trim() || loading) return;

    setError(null);
    abortRef.current = false;

    // 1. Add user message immediately
    const userMessage = {
      role:      "user",
      content:   text.trim(),
      timestamp: new Date().toISOString(),
    };

    setMessages((prev) => {
      const updated = [...prev, userMessage];

      // 2. Save to Firebase in background
      if (sessionId) {
        saveChatMessage(sessionId, "user", text.trim()).catch(console.error);
      }

      return updated;
    });

    setLoading(true);

    try {
      // 3. Get current messages for history
      const currentMessages = await new Promise((resolve) => {
        setMessages((prev) => {
          resolve(prev);
          return prev;
        });
      });

      // 4. Call API
      const data = await sendChatMessage(
        text.trim(),
        getApiHistory(currentMessages)
      );

      if (abortRef.current) return;

      // 5. Add assistant message
      const assistantMessage = {
        role:      "assistant",
        content:   data.response,
        timestamp: new Date().toISOString(),
        places:    data.places || [],
      };

      setMessages((prev) => [...prev, assistantMessage]);

      // 6. Save assistant reply to Firebase
      if (sessionId) {
        saveChatMessage(sessionId, "assistant", data.response).catch(console.error);
      }

    } catch (err) {
      if (abortRef.current) return;

      setError(err.message || "Something went wrong");

      // Add error message to chat
      setMessages((prev) => [
        ...prev,
        {
          role:      "assistant",
          content:   err.message || "Sorry, I could not connect. Please try again.",
          timestamp: new Date().toISOString(),
          error:     true,
        },
      ]);
    } finally {
      if (!abortRef.current) setLoading(false);
    }
  }, [loading, sessionId, getApiHistory]);

  // ── Clear chat ─────────────────────────────────────────────
  const clearChat = useCallback(async () => {
    abortRef.current = true;
    setMessages([]);
    setLoading(false);
    setError(null);

    if (sessionId) {
      try {
        await clearChatSession(sessionId);
      } catch (err) {
        console.error("Failed to clear session:", err);
      }
    }
  }, [sessionId]);

  // ── Retry last failed message ──────────────────────────────
  const retryLast = useCallback(() => {
    const lastUserMsg = [...messages]
      .reverse()
      .find((m) => m.role === "user");

    if (lastUserMsg) {
      // Remove the last error message
      setMessages((prev) =>
        prev.filter(
          (m, i) => !(i === prev.length - 1 && m.error)
        )
      );
      sendMessage(lastUserMsg.content);
    }
  }, [messages, sendMessage]);

  return {
    messages,
    loading,
    historyLoad,
    error,
    sendMessage,
    clearChat,
    retryLast,
    loadHistory,
    messageCount: messages.length,
    hasMessages:  messages.length > 0,
  };
};

export default useChat;