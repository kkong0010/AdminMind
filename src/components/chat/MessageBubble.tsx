import { Message } from '@/types';
import { format } from 'date-fns';

interface MessageBubbleProps {
  message: Message;
}

export default function MessageBubble({ message }: MessageBubbleProps) {
  const isAgent = message.sender === 'agent' || message.sender === 'system';

  return (
    <div
      className={`flex ${isAgent ? 'justify-start' : 'justify-end'} mb-md`}
    >
      <div
        className={`rounded-lg px-md py-sm max-w-[70%] ${
          isAgent
            ? 'bg-gray-100 text-gray-800'
            : 'bg-admin text-white'
        }`}
      >
        <p className="text-sm whitespace-pre-wrap">{message.content}</p>
        {message.attachments && message.attachments.length > 0 && (
          <div className="mt-sm space-y-sm">
            {message.attachments.map((file) => (
              <div key={file.id}>
                {file.type.startsWith('image/') ? (
                  <img
                    src={file.url}
                    alt={file.name}
                    className="rounded max-w-full"
                  />
                ) : (
                  <a
                    href={file.url}
                    download={file.name}
                    className="flex items-center gap-xs text-xs underline"
                  >
                    📎 {file.name}
                  </a>
                )}
              </div>
            ))}
          </div>
        )}
        <span
          className={`text-xs mt-xs block ${
            isAgent ? 'opacity-60' : 'opacity-80'
          }`}
        >
          {format(message.timestamp, 'HH:mm')}
        </span>
      </div>
    </div>
  );
}
