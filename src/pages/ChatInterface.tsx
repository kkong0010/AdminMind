import { useEffect } from 'react';
import { useChatStore } from '@/store/useChatStore';
import { mockConversations, mockMessages } from '@/data/mockConversations';
import MessageBubble from '@/components/chat/MessageBubble';
import MessageInput from '@/components/chat/MessageInput';
import Badge from '@/components/common/Badge';
import { formatDistanceToNow } from 'date-fns';

export default function ChatInterface() {
  const {
    conversations,
    currentConversation,
    messages,
    setConversations,
    setCurrentConversation,
    setMessages,
    sendMessage,
  } = useChatStore();

  useEffect(() => {
    setConversations(mockConversations);
    if (mockConversations.length > 0) {
      setCurrentConversation(mockConversations[0]);
      setMessages(
        mockMessages.filter((m) => m.conversationId === mockConversations[0].id)
      );
    }
  }, [setConversations, setCurrentConversation, setMessages]);

  const handleConversationClick = (convId: string) => {
    const conv = conversations.find((c) => c.id === convId);
    if (conv) {
      setCurrentConversation(conv);
      setMessages(mockMessages.filter((m) => m.conversationId === convId));
    }
  };

  return (
    <div className="h-full flex gap-lg">
      {/* Conversation List */}
      <div className="w-80 bg-bg-secondary rounded-md shadow overflow-hidden flex flex-col">
        <div className="p-lg border-b border-border-light">
          <h2 className="text-xl font-semibold text-text-primary">
            对话列表
          </h2>
        </div>
        <div className="flex-1 overflow-y-auto custom-scrollbar">
          {conversations.map((conv) => (
            <div
              key={conv.id}
              onClick={() => handleConversationClick(conv.id)}
              className={`p-md border-b border-border-light cursor-pointer transition-colors ${
                currentConversation?.id === conv.id
                  ? 'bg-admin-lighter'
                  : 'hover:bg-bg-tertiary'
              }`}
            >
              <div className="flex items-start justify-between mb-xs">
                <h3 className="font-semibold text-text-primary text-sm">
                  {conv.title}
                </h3>
                <Badge variant={conv.scenario}>{conv.scenario}</Badge>
              </div>
              <p className="text-xs text-text-secondary line-clamp-2 mb-xs">
                {conv.lastMessage}
              </p>
              <div className="flex items-center justify-between">
                <span className="text-xs text-text-tertiary">
                  {conv.lastMessageTime &&
                    formatDistanceToNow(conv.lastMessageTime, {
                      addSuffix: true,
                    })}
                </span>
                {conv.unreadCount > 0 && (
                  <span className="bg-error text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                    {conv.unreadCount}
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Chat Area */}
      <div className="flex-1 bg-bg-secondary rounded-md shadow flex flex-col">
        {currentConversation ? (
          <>
            {/* Chat Header */}
            <div className="p-lg border-b border-border-light">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-semibold text-text-primary">
                    {currentConversation.title}
                  </h2>
                  <p className="text-sm text-text-secondary">
                    状态: {currentConversation.status === 'active' ? '进行中' : currentConversation.status === 'completed' ? '已完成' : '已归档'}
                  </p>
                </div>
                <Badge variant={currentConversation.scenario}>
                  {currentConversation.scenario}
                </Badge>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-lg custom-scrollbar">
              {messages.length > 0 ? (
                messages.map((message) => (
                  <MessageBubble key={message.id} message={message} />
                ))
              ) : (
                <div className="flex items-center justify-center h-full">
                  <p className="text-text-tertiary">暂无消息</p>
                </div>
              )}
            </div>

            {/* Message Input */}
            <MessageInput onSend={sendMessage} />
          </>
        ) : (
          <div className="flex items-center justify-center h-full">
            <p className="text-text-tertiary">
              选择一个对话开始聊天
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
