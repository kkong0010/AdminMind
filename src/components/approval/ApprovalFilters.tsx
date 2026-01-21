import Button from '@/components/common/Button';

interface ApprovalFiltersProps {
  statusFilter: 'all' | 'pending' | 'approved' | 'rejected';
  typeFilter: 'all' | 'reimbursement' | 'visitor' | 'teambuilding' | 'supplies' | 'assets';
  onStatusChange: (status: 'all' | 'pending' | 'approved' | 'rejected') => void;
  onTypeChange: (type: 'all' | 'reimbursement' | 'visitor' | 'teambuilding' | 'supplies' | 'assets') => void;
}

export default function ApprovalFilters({
  statusFilter,
  typeFilter,
  onStatusChange,
  onTypeChange,
}: ApprovalFiltersProps) {
  const statuses: Array<'all' | 'pending' | 'approved' | 'rejected'> = [
    'all',
    'pending',
    'approved',
    'rejected',
  ];

  const statusLabels = {
    all: '全部',
    pending: '待审批',
    approved: '已批准',
    rejected: '已拒绝',
  };

  const types: Array<'all' | 'reimbursement' | 'visitor' | 'teambuilding' | 'supplies' | 'assets'> = [
    'all',
    'reimbursement',
    'visitor',
    'teambuilding',
    'supplies',
    'assets',
  ];

  const typeLabels = {
    all: '全部',
    reimbursement: '报销',
    visitor: '访客',
    teambuilding: '团建',
    supplies: '用品',
    assets: '资产',
  };

  return (
    <div className="bg-bg-secondary rounded-md p-lg shadow mb-lg">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-lg">
        {/* Status Filter */}
        <div>
          <label className="block text-sm font-medium text-text-primary mb-sm">
            状态
          </label>
          <div className="flex flex-wrap gap-sm">
            {statuses.map((status) => (
              <Button
                key={status}
                variant={statusFilter === status ? 'primary' : 'secondary'}
                size="sm"
                onClick={() => onStatusChange(status)}
              >
                {statusLabels[status]}
              </Button>
            ))}
          </div>
        </div>

        {/* Type Filter */}
        <div>
          <label className="block text-sm font-medium text-text-primary mb-sm">
            类型
          </label>
          <div className="flex flex-wrap gap-sm">
            {types.map((type) => (
              <Button
                key={type}
                variant={typeFilter === type ? 'primary' : 'secondary'}
                size="sm"
                onClick={() => onTypeChange(type)}
              >
                {typeLabels[type]}
              </Button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
