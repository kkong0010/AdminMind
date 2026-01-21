import React, { useState } from 'react';
import { Send, Paperclip } from 'lucide-react';
import Button from '../common/Button';

interface MessageInputProps {
  onSend: (content: string, files?: File[]) => void;
}

export default function MessageInput({ onSend }: MessageInputProps) {
  const [message, setMessage] = useState('');
  const [files, setFiles] = useState<File[]>([]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (message.trim() || files.length > 0) {
      onSend(message, files);
      setMessage('');
      setFiles([]);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setFiles(Array.from(e.target.files));
    }
  };

  return (
    <form onSubmit={handleSubmit} className="border-t border-border-light p-md bg-bg-secondary">
      {files.length > 0 && (
        <div className="mb-sm">
          <div className="flex flex-wrap gap-xs">
            {files.map((file, idx) => (
              <div
                key={idx}
                className="bg-bg-tertiary px-sm py-xs rounded text-xs flex items-center gap-xs"
              >
                <span>📎 {file.name}</span>
                <button
                  type="button"
                  onClick={() => setFiles(files.filter((_, i) => i !== idx))}
                  className="text-error hover:text-error-dark"
                >
                  ✕
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="flex gap-sm items-end">
        <label className="cursor-pointer p-sm hover:bg-bg-tertiary rounded transition-colors">
          <Paperclip size={20} className="text-text-secondary" />
          <input
            type="file"
            multiple
            onChange={handleFileChange}
            className="hidden"
          />
        </label>

        <textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="输入您的消息..."
          className="flex-1 px-md py-sm bg-bg-primary border border-border-light rounded resize-none focus:outline-none focus:border-admin transition-colors"
          rows={2}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
              e.preventDefault();
              handleSubmit(e);
            }
          }}
        />

        <Button type="submit" variant="primary" className="flex items-center gap-xs">
          <Send size={16} />
          发送
        </Button>
      </div>
    </form>
  );
}
