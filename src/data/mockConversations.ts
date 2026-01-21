import { Conversation, Message } from '@/types';

export const mockConversations: Conversation[] = [
  {
    id: 'conv-1',
    userId: '3',
    scenario: 'reimbursement',
    status: 'active',
    title: 'Team Lunch Reimbursement',
    lastMessage: 'I need to submit a reimbursement for our team lunch yesterday.',
    lastMessageTime: new Date(Date.now() - 1000 * 60 * 30), // 30分钟前
    unreadCount: 2,
  },
  {
    id: 'conv-2',
    userId: '4',
    scenario: 'visitor',
    status: 'active',
    title: 'Client Visit Request',
    lastMessage: 'Can you help me arrange a visitor pass for our client?',
    lastMessageTime: new Date(Date.now() - 1000 * 60 * 60 * 2), // 2小时前
    unreadCount: 1,
  },
  {
    id: 'conv-3',
    userId: '5',
    scenario: 'supplies',
    status: 'completed',
    title: 'Office Supplies Request',
    lastMessage: 'Your supplies order has been approved and will arrive tomorrow.',
    lastMessageTime: new Date(Date.now() - 1000 * 60 * 60 * 24), // 1天前
    unreadCount: 0,
  },
  {
    id: 'conv-4',
    userId: '2',
    scenario: 'teambuilding',
    status: 'active',
    title: 'Q2 Team Building Event',
    lastMessage: 'I want to organize a team building event for Q2.',
    lastMessageTime: new Date(Date.now() - 1000 * 60 * 60 * 24 * 2), // 2天前
    unreadCount: 0,
  },
];

export const mockMessages: Message[] = [
  {
    id: 'msg-1',
    conversationId: 'conv-1',
    sender: 'user',
    content: 'Hi! I need to submit a reimbursement for our team lunch yesterday.',
    timestamp: new Date(Date.now() - 1000 * 60 * 35),
  },
  {
    id: 'msg-2',
    conversationId: 'conv-1',
    sender: 'agent',
    content: 'Sure! I can help you with that. What was the total amount?',
    timestamp: new Date(Date.now() - 1000 * 60 * 34),
  },
  {
    id: 'msg-3',
    conversationId: 'conv-1',
    sender: 'user',
    content: 'It was $85.50 for lunch at Marina Bay Restaurant.',
    timestamp: new Date(Date.now() - 1000 * 60 * 33),
  },
  {
    id: 'msg-4',
    conversationId: 'conv-1',
    sender: 'agent',
    content: 'Great! Could you please upload the receipt?',
    timestamp: new Date(Date.now() - 1000 * 60 * 32),
  },
  {
    id: 'msg-5',
    conversationId: 'conv-1',
    sender: 'user',
    content: 'Here is the receipt.',
    timestamp: new Date(Date.now() - 1000 * 60 * 30),
    attachments: [
      {
        id: 'att-1',
        name: 'receipt.jpg',
        url: 'https://via.placeholder.com/300x400/E8F1F4/4A7C8C?text=Receipt',
        type: 'image/jpeg',
        size: 245678,
      },
    ],
  },
];
