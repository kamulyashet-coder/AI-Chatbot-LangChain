
"use client";

import { useState, useRef, useEffect } from "react";
import ReactMarkdown from "react-markdown";

const suggestions = [
  {
    icon: "⌘",
    title: "Write code",
    description: "Create programs and solve coding problems",
    prompt: "Write a Python program to check whether a number is prime.",
  },
  {
    icon: "✧",
    title: "Learn something",
    description: "Understand difficult topics easily",
    prompt: "Explain artificial intelligence in simple words.",
  },
  {
    icon: "◈",
    title: "Generate ideas",
    description: "Explore creative ideas and solutions",
    prompt: "Give me some innovative computer science project ideas.",
  },
  {
    icon: "◎",
    title: "Improve writing",
    description: "Write, edit and improve your content",
    prompt: "Help me write a professional introduction about myself.",
  },
];

export default function Home() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [chatHistory, setChatHistory] = useState([]);

  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages, loading]);

  const sendMessage = async (e, customMessage) => {
    if (e) e.preventDefault();

    const userMessage = (customMessage || input).trim();

    if (!userMessage || loading) return;

    const history = messages.map((msg) => ({
      role: msg.role,
      content: msg.content,
    }));

    setMessages((prev) => [
      ...prev,
      { role: "user", content: userMessage },
    ]);

    setInput("");
    setLoading(true);
    setError("");

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: userMessage,
          history,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Something went wrong.");
      }

      if (typeof data.reply !== "string") {
        throw new Error("Invalid AI response.");
      }

      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: data.reply },
      ]);

      setChatHistory((prev) => {
        const title = userMessage.length > 28
          ? userMessage.slice(0, 28) + "..."
          : userMessage;

        return [title, ...prev.filter((item) => item !== title)];
      });

    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
      inputRef.current?.focus();
    }
  };

  const clearChat = () => {
    if (loading) return;

    setMessages([]);
    setInput("");
    setError("");
  };

  const selectSuggestion = (prompt) => {
    sendMessage(null, prompt);
  };

  return (
    <main className="app-layout">

      {/* SIDEBAR */}

      <aside className={`sidebar ${sidebarOpen ? "sidebar-open" : "sidebar-closed"}`}>

        <div className="sidebar-top">

          <div className="brand">
            <div className="brand-icon">✦</div>
            <span>AI Assistant</span>
          </div>

          <button
            className="icon-button sidebar-toggle"
            onClick={() => setSidebarOpen(false)}
            title="Close sidebar"
          >
            ×
          </button>

        </div>

        <button
          className="new-chat-button"
          onClick={clearChat}
          disabled={loading}
        >
          <span>＋</span>
          New Chat
        </button>

        <div className="sidebar-section">

          <p className="sidebar-heading">YOUR CHATS</p>

          {chatHistory.length > 0 ? (
            chatHistory.map((chat, index) => (
              <button
                key={index}
                className="history-item"
                onClick={() => {
                  clearChat();
                }}
              >
                <span>◷</span>
                <span>{chat}</span>
              </button>
            ))
          ) : (
            <p className="empty-history">
              Your conversations will appear here.
            </p>
          )}

        </div>

        <div className="sidebar-bottom">
          <div className="profile-avatar">AI</div>

          <div className="profile-details">
            <p>AI Assistant</p>
            <span>Personal AI workspace</span>
          </div>

          <span className="profile-menu">⋯</span>
        </div>

      </aside>

      {/* MAIN CONTENT */}

      <section className="main-content">

        {!sidebarOpen && (
          <button
            className="open-sidebar icon-button"
            onClick={() => setSidebarOpen(true)}
            title="Open sidebar"
          >
            ☰
          </button>
        )}

        {/* HEADER */}

        <header className="top-header">

          <div className="header-brand">
            <span className="mobile-brand-icon">✦</span>
            <span>AI Assistant</span>
            <span className="model-label">Local AI</span>
          </div>

          <button
            className="header-new-chat"
            onClick={clearChat}
            disabled={loading}
          >
            ＋ <span>New chat</span>
          </button>

        </header>

        {/* CHAT AREA */}

        <div className="chat-area">

          {messages.length === 0 ? (

            <div className="welcome-content">

              <div className="welcome-icon">
                <span>✧</span>
              </div>

              <p className="welcome-small">
                YOUR PERSONAL AI ASSISTANT
              </p>

              <h1>
                What can I help you
                <span> explore today?</span>
              </h1>

              <p className="welcome-description">
                Ask questions, learn new things, write code,
                or bring your ideas to life.
              </p>

              {/* SUGGESTION CARDS */}

              <div className="suggestion-grid">

                {suggestions.map((item, index) => (
                  <button
                    key={index}
                    className="suggestion-card"
                    onClick={() => selectSuggestion(item.prompt)}
                    disabled={loading}
                  >
                    <span className="suggestion-icon">
                      {item.icon}
                    </span>

                    <span className="suggestion-title">
                      {item.title}
                    </span>

                    <span className="suggestion-description">
                      {item.description}
                    </span>

                    <span className="suggestion-arrow">↗</span>
                  </button>
                ))}

              </div>

            </div>

          ) : (

            <div className="messages-container">

              {messages.map((msg, index) => (

                <div
                  key={index}
                  className={`message-row ${msg.role}`}
                >

                  {msg.role === "assistant" && (
                    <div className="ai-avatar">✦</div>
                  )}

                  <div className="message-content">

                    <p className="message-author">
                      {msg.role === "user" ? "You" : "AI Assistant"}
                    </p>

                    <div className="message-text">

                      {msg.role === "assistant" ? (
                        <ReactMarkdown>
                          {msg.content}
                        </ReactMarkdown>
                      ) : (
                        <p>{msg.content}</p>
                      )}

                    </div>

                  </div>

                </div>

              ))}

              {loading && (
                <div className="message-row assistant">
                  <div className="ai-avatar">✦</div>

                  <div className="message-content">
                    <p className="message-author">AI Assistant</p>

                    <div className="typing-indicator">
                      <span></span>
                      <span></span>
                      <span></span>
                    </div>
                  </div>
                </div>
              )}

              {error && (
                <div className="error-message">
                  {error}
                </div>
              )}

              <div ref={messagesEndRef} />

            </div>

          )}

        </div>

        {/* INPUT AREA */}

        <footer className="input-section">

          <form
            className="chat-input-box"
            onSubmit={(e) => sendMessage(e)}
          >

            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Message AI Assistant..."
              disabled={loading}
            />

            <div className="input-actions">

              <span className="input-hint">
                ↵ Send message
              </span>

              <button
                type="submit"
                className="send-button"
                disabled={loading || !input.trim()}
                title="Send message"
              >
                ↑
              </button>

            </div>

          </form>

          <p className="disclaimer">
            AI can make mistakes. Always verify important information.
          </p>

        </footer>

      </section>

    </main>
  );
}
