import { Approval } from '@/types';
import Badge from '@/components/common/Badge';
import Button from '@/components/common/Button';
import { Check, X } from 'lucide-react';

interface ApprovalCardProps {
  approval: Approval;
  onApprove: (id: string) => void;
  onReject: (id: string) => void;
}

export default function ApprovalCard({ approval, onApprove, onReject }: ApprovalCardProps) {
  return (
    <div className="bg-bg-secondary rounded-md p-lg shadow hover:shadow-md transition-shadow">
      <div className="flex justify-between items-start mb-md">
        <div className="flex-1">
          <div className="flex gap-sm items-center mb-xs">
            <Badge variant={approval.type}>{approval.type}</Badge>
            <Badge variant={approval.status}>{approval.status}</Badge>
          </div>
          <h3 className="text-lg font-semibold text-text-primary mb-xs">
            {approval.title}
          </h3>
          <p className="text-sm text-text-secondary mb-xs">
            申请人: {approval.requester} • {approval.timeAgo}
          </p>
        </div>
        {approval.amount && (
          <div className="text-right">
            <p className="text-2xl font-bold text-text-primary">
              ${approval.amount.toFixed(2)}
            </p>
          </div>
        )}
      </div>

      <p className="text-text-secondary mb-md">{approval.description}</p>

      {approval.metadata && (
        <div className="mb-md p-sm bg-bg-tertiary rounded text-xs">
          <div className="grid grid-cols-2 gap-xs">
            {Object.entries(approval.metadata).map(([key, value]) => (
              <div key={key}>
                <span className="text-text-tertiary">{key}: </span>
                <span className="text-text-primary">
                  {typeof value === 'object'
                    ? JSON.stringify(value)
                    : String(value)}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {approval.status === 'pending' && (
        <div className="flex gap-sm justify-end">
          <Button
            variant="outline"
            size="sm"
            onClick={() => onReject(approval.id)}
            className="flex items-center gap-xs"
          >
            <X size={16} />
            拒绝
          </Button>
          <Button
            variant="success"
            size="sm"
            onClick={() => onApprove(approval.id)}
            className="flex items-center gap-xs"
          >
            <Check size={16} />
            批准
          </Button>
        </div>
      )}
    </div>
  );
}
