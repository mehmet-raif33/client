'use client';

import { useState, useCallback, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  Search,
  Send,
  MoreVertical,
  Image as ImageIcon,
  Smile,
  Paperclip,
} from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';

interface Message {
  id: number;
  senderId: number;
  content: string;
  createdAt: string;
  isRead: boolean;
}

interface Conversation {
  id: number;
  user: {
    id: number;
    username: string;
    avatar: string;
    isOnline: boolean;
  };
  lastMessage: string;
  lastMessageTime: string;
  unreadCount: number;
}

export default function MessagesPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedConversation, setSelectedConversation] = useState<number | null>(null);
  const [messageInput, setMessageInput] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Mock data - replace with API calls
  const [conversations] = useState<Conversation[]>([
    {
      id: 1,
      user: {
        id: 2,
        username: 'johndoe',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=John',
        isOnline: true,
      },
      lastMessage: 'Hey! How are you?',
      lastMessageTime: new Date(Date.now() - 1000 * 60 * 5).toISOString(),
      unreadCount: 2,
    },
    {
      id: 2,
      user: {
        id: 3,
        username: 'janedoe',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Jane',
        isOnline: false,
      },
      lastMessage: 'Thanks for the help!',
      lastMessageTime: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(),
      unreadCount: 0,
    },
  ]);

  const [messages] = useState<Message[]>([
    {
      id: 1,
      senderId: 2,
      content: 'Hey! How are you?',
      createdAt: new Date(Date.now() - 1000 * 60 * 10).toISOString(),
      isRead: true,
    },
    {
      id: 2,
      senderId: 1,
      content: 'I\'m good! Working on a new project',
      createdAt: new Date(Date.now() - 1000 * 60 * 9).toISOString(),
      isRead: true,
    },
    {
      id: 3,
      senderId: 2,
      content: 'That\'s awesome! What are you building?',
      createdAt: new Date(Date.now() - 1000 * 60 * 5).toISOString(),
      isRead: false,
    },
  ]);

  const selectedConv = conversations.find((c) => c.id === selectedConversation);

  const handleSendMessage = useCallback((e: React.FormEvent) => {
    e.preventDefault();
    if (!messageInput.trim()) return;
    
    // TODO: Implement send message API
    console.log('Send message:', messageInput);
    setMessageInput('');
  }, [messageInput]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const filteredConversations = conversations.filter((conv) =>
    conv.user.username.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="rounded-2xl border border-white/5 bg-black/50 px-4 sm:px-5 py-3 sm:py-4 backdrop-blur-xl">
        <div>
          <p className="text-xs uppercase tracking-[0.28em] text-teal-400/80">Direct</p>
          <h2 className="text-2xl font-black text-white">Messages</h2>
          <p className="text-sm text-gray-400">Your private conversations</p>
        </div>
      </div>

      {/* Messages Container */}
      <div className="grid h-[600px] gap-4 md:grid-cols-[320px_1fr]">
        {/* Conversations List */}
        <div className="flex flex-col rounded-3xl border border-white/10 bg-white/[0.02]">
          {/* Search */}
          <div className="border-b border-white/10 p-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-500" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search messages..."
                className="w-full rounded-xl border border-white/10 bg-white/[0.03] py-2 pl-10 pr-4 text-sm text-white placeholder:text-gray-500 focus:border-teal-400/60 focus:outline-none focus:ring-2 focus:ring-teal-400/30"
              />
            </div>
          </div>

          {/* Conversations */}
          <div className="flex-1 overflow-y-auto">
            {filteredConversations.length > 0 ? (
              filteredConversations.map((conv) => (
                <button
                  key={conv.id}
                  onClick={() => setSelectedConversation(conv.id)}
                  className={`flex w-full items-center gap-3 border-b border-white/5 p-4 transition-all hover:bg-white/[0.05] ${
                    selectedConversation === conv.id ? 'bg-teal-500/10' : ''
                  }`}
                >
                  <div className="relative flex-shrink-0">
                    <img
                      src={conv.user.avatar}
                      alt={conv.user.username}
                      className="h-12 w-12 rounded-full"
                    />
                    {conv.user.isOnline && (
                      <div className="absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-black bg-green-500"></div>
                    )}
                  </div>
                  <div className="flex-1 text-left">
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-white">
                        @{conv.user.username}
                      </span>
                      <span className="text-xs text-gray-500">
                        {formatDistanceToNow(new Date(conv.lastMessageTime), {
                          addSuffix: false,
                        })}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <p className="truncate text-sm text-gray-400">
                        {conv.lastMessage}
                      </p>
                      {conv.unreadCount > 0 && (
                        <span className="ml-2 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-teal-500 text-xs font-bold text-white">
                          {conv.unreadCount}
                        </span>
                      )}
                    </div>
                  </div>
                </button>
              ))
            ) : (
              <div className="flex h-full items-center justify-center p-8 text-center">
                <div>
                  <p className="text-sm font-semibold text-white">No conversations</p>
                  <p className="text-xs text-gray-500">Start a new conversation</p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Chat Area */}
        <div className="flex flex-col rounded-3xl border border-white/10 bg-white/[0.02]">
          {selectedConv ? (
            <>
              {/* Chat Header */}
              <div className="flex items-center justify-between border-b border-white/10 p-4">
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <img
                      src={selectedConv.user.avatar}
                      alt={selectedConv.user.username}
                      className="h-10 w-10 rounded-full"
                    />
                    {selectedConv.user.isOnline && (
                      <div className="absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-black bg-green-500"></div>
                    )}
                  </div>
                  <div>
                    <p className="font-semibold text-white">
                      @{selectedConv.user.username}
                    </p>
                    <p className="text-xs text-gray-500">
                      {selectedConv.user.isOnline ? 'Online' : 'Offline'}
                    </p>
                  </div>
                </div>
                <button className="rounded-full p-2 text-gray-400 hover:bg-white/5 hover:text-white">
                  <MoreVertical className="h-5 w-5" />
                </button>
              </div>

              {/* Messages */}
              <div className="flex-1 space-y-4 overflow-y-auto p-4">
                {messages.map((message) => {
                  const isSent = message.senderId === 1; // Current user ID
                  return (
                    <motion.div
                      key={message.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className={`flex ${isSent ? 'justify-end' : 'justify-start'}`}
                    >
                      <div
                        className={`max-w-[70%] rounded-2xl px-4 py-2 ${
                          isSent
                            ? 'bg-teal-500 text-white'
                            : 'bg-white/[0.05] text-white'
                        }`}
                      >
                        <p className="text-sm">{message.content}</p>
                        <p
                          className={`mt-1 text-xs ${
                            isSent ? 'text-teal-100' : 'text-gray-500'
                          }`}
                        >
                          {formatDistanceToNow(new Date(message.createdAt), {
                            addSuffix: true,
                          })}
                        </p>
                      </div>
                    </motion.div>
                  );
                })}
                <div ref={messagesEndRef} />
              </div>

              {/* Message Input */}
              <form
                onSubmit={handleSendMessage}
                className="border-t border-white/10 p-4"
              >
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    className="rounded-full p-2 text-gray-400 hover:bg-white/5 hover:text-white"
                  >
                    <Paperclip className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    className="rounded-full p-2 text-gray-400 hover:bg-white/5 hover:text-white"
                  >
                    <ImageIcon className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    className="rounded-full p-2 text-gray-400 hover:bg-white/5 hover:text-white"
                  >
                    <Smile className="h-5 w-5" />
                  </button>
                  <input
                    type="text"
                    value={messageInput}
                    onChange={(e) => setMessageInput(e.target.value)}
                    placeholder="Type a message..."
                    className="flex-1 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-2 text-sm text-white placeholder:text-gray-500 focus:border-teal-400/60 focus:outline-none focus:ring-2 focus:ring-teal-400/30"
                  />
                  <button
                    type="submit"
                    disabled={!messageInput.trim()}
                    className="rounded-full bg-teal-500 p-2.5 text-white transition hover:bg-teal-600 disabled:opacity-50"
                  >
                    <Send className="h-5 w-5" />
                  </button>
                </div>
              </form>
            </>
          ) : (
            <div className="flex h-full items-center justify-center p-8 text-center">
              <div>
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-teal-500/10">
                  <Send className="h-8 w-8 text-teal-500" />
                </div>
                <p className="text-lg font-semibold text-white">
                  Select a conversation
                </p>
                <p className="text-sm text-gray-500">
                  Choose from your existing messages or start a new one
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

