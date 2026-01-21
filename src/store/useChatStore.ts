import { create } from 'zustand';
import { Conversation, Message } from '@/types';

interface ChatState {
  conversations: Conversation[];
  currentConversation: Conversation | null;
  messages: Message[];
  setConversations: (conversations: Conversation[]) => void;
  setCurrentConversation: (conversation: Conversation | null) => void;
  setMessages: (messages: Message[]) => void;
  addMessage: (message: Message) => void;
  sendMessage: (content: string, attachments?: File[]) => void;
}

export const useChatStore = create<ChatState>((set, get) => ({
  conversations: [],
  currentConversation: null,
  messages: [],

  setConversations: (conversations) => set({ conversations }),

  setCurrentConversation: (conversation) =>
    set({ currentConversation: conversation }),

  setMessages: (messages) => set({ messages }),

  addMessage: (message) =>
    set({ messages: [...get().messages, message] }),

  sendMessage: (content, attachments) => {
    const currentConv = get().currentConversation;
    if (!currentConv) return;

    // 添加用户消息
    const userMessage: Message = {
      id: Date.now().toString(),
      conversationId: currentConv.id,
      sender: 'user',
      content,
      timestamp: new Date(),
      attachments: attachments?.map((f) => ({
        id: Date.now().toString() + f.name,
        name: f.name,
        url: URL.createObjectURL(f),
        type: f.type,
        size: f.size,
      })),
    };

    get().addMessage(userMessage);

    // 模拟 Agent 响应
    setTimeout(() => {
      const agentMessage: Message = {
        id: (Date.now() + 1).toString(),
        conversationId: currentConv.id,
        sender: 'agent',
        content: '收到！我正在处理您的请求...',
        timestamp: new Date(),
      };
      get().addMessage(agentMessage);
    }, 1000);
  },
}));
