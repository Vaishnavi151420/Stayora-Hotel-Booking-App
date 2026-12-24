import { useState } from "react";
import { createPortal } from "react-dom";

import {
  MainContainer,
  ChatContainer,
  MessageList,
  Message,
  MessageInput,
} from "@chatscope/chat-ui-kit-react";

import { IoClose, IoChatbubbleEllipses } from "react-icons/io5";
import { FaPaperPlane } from "react-icons/fa";

import "@chatscope/chat-ui-kit-styles/dist/default/styles.min.css";
import "./chatbot.css";

const initialMessages = [
  {
    message:
      "Hello! Welcome to Stayora. I'm your travel assistant. How can I help you plan your perfect stay?",
    sender: "bot",
  },
];

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState(initialMessages);

  const getBotReply = (text) => {
    const message = text.toLowerCase();

    if (
      message.includes("hi") ||
      message.includes("hello") ||
      message.includes("hey")
    ) {
      return "Hello! Welcome to Stayora. Where would you like to travel?";
    }

    if (message.includes("bali")) {
      return "Bali is a beautiful destination known for its beaches, temples, and relaxing resorts. Would you like to explore hotels in Bali?";
    }

    if (message.includes("dubai")) {
      return "Dubai offers luxury hotels, shopping, beautiful beaches, and amazing attractions. You can explore our available stays in Dubai!";
    }

    if (message.includes("paris")) {
      return "Paris is perfect for a romantic getaway! Explore hotels near the Eiffel Tower and other famous attractions.";
    }

    if (message.includes("london")) {
      return "London has wonderful sightseeing, shopping, and cultural experiences. Would you like to find a hotel there?";
    }

    if (message.includes("thailand")) {
      return "Thailand is a fantastic destination for beaches, food, shopping, and adventure. You can explore stays in Thailand!";
    }

    if (message.includes("malaysia")) {
      return "Malaysia offers beautiful islands, modern cities, and amazing food. Let me help you find a comfortable stay!";
    }

    if (
      message.includes("hotel") ||
      message.includes("room") ||
      message.includes("stay")
    ) {
      return "You can explore our hotel collection on Stayora. We offer different stays to suit your travel preferences. Which destination are you interested in?";
    }

    if (
      message.includes("book") ||
      message.includes("booking") ||
      message.includes("reservation")
    ) {
      return "You can select your preferred hotel, check the room details, and proceed with booking through Stayora.";
    }

    if (
      message.includes("price") ||
      message.includes("cost") ||
      message.includes("budget")
    ) {
      return "Hotel prices depend on the destination, room type, and travel dates. Explore our hotel listings to compare available options.";
    }

    if (
      message.includes("thank")
    ) {
      return "You're welcome! I'm happy to help. Have a wonderful journey with Stayora!";
    }

    return "I'd be happy to help! You can ask me about destinations, hotels, rooms, or bookings. Where would you like to travel?";
  };

  const handleSend = (text) => {
    if (!text.trim()) return;

    const userMessage = {
      message: text.trim(),
      sender: "user",
    };

    const botMessage = {
      message: getBotReply(text),
      sender: "bot",
    };

    setMessages((previousMessages) => [
      ...previousMessages,
      userMessage,
      botMessage,
    ]);
  };

  return createPortal(
    <div className="stayora-chatbot">
      {isOpen && (
        <div className="stayora-chat-window">
          {/* Header */}
          <div className="stayora-chat-header">
            <div className="stayora-chat-brand">
              <div className="stayora-chat-logo">
                <FaPaperPlane />
              </div>

              <div>
                <h5>Stayora Assistant</h5>
                <span>Your travel companion</span>
              </div>
            </div>

            <button
              className="stayora-chat-close"
              onClick={() => setIsOpen(false)}
              aria-label="Close chatbot"
            >
              <IoClose />
            </button>
          </div>

          {/* Chat body */}
          <div className="stayora-chat-body">
            <MainContainer>
              <ChatContainer>
                <MessageList>
                  <div className="stayora-chat-welcome">
                    <span>Welcome to Stayora!</span>
                    <p>
                      Ask me anything about destinations, hotels, and bookings.
                    </p>
                  </div>

                  {messages.map((msg, index) => (
                    <Message
                      key={index}
                      model={{
                        message: msg.message,
                        sentTime: "just now",
                        sender: msg.sender,
                        direction:
                          msg.sender === "user" ? "outgoing" : "incoming",
                        position: "single",
                      }}
                    />
                  ))}
                </MessageList>

                <MessageInput
                  placeholder="Type your message..."
                  onSend={handleSend}
                  attachButton={false}
                  sendButton={true}
                />
              </ChatContainer>
            </MainContainer>
          </div>

          {/* Footer */}
          <div className="stayora-chat-footer">
            Powered by <strong>Stayora</strong>
          </div>
        </div>
      )}

      {/* Floating button */}
      <button
        className="stayora-chat-toggle"
        onClick={() => setIsOpen((previous) => !previous)}
        aria-label={isOpen ? "Close chat" : "Open chat"}
      >
        <IoChatbubbleEllipses />
      </button>
    </div>,
    document.body
  );
}