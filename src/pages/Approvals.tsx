import { useEffect } from 'react';
import { useApprovalStore } from '@/store/useApprovalStore';
import { mockApprovals } from '@/data/mockApprovals';
import ApprovalCard from '@/components/approval/ApprovalCard';
import ApprovalFilters from '@/components/approval/ApprovalFilters';

export default function Approvals() {
  const {
    approvals,
    filter,
    setApprovals,
    setFilter,
    approveRequest,
    rejectRequest,
    getFilteredApprovals,
  } = useApprovalStore();

  useEffect(() => {
    setApprovals(mockApprovals);
  }, [setApprovals]);

  const filteredApprovals = getFilteredApprovals();

  return (
    <div>
      {/* Page Header */}
      <div className="mb-lg">
        <h1 className="text-3xl font-bold text-text-primary mb-xs">
          审批队列
        </h1>
        <p className="text-text-secondary">
          查看和管理待审批的请求
        </p>
      </div>

      {/* Filters */}
      <ApprovalFilters
        statusFilter={filter.status}
        typeFilter={filter.type}
        onStatusChange={(status) => setFilter({ status })}
        onTypeChange={(type) => setFilter({ type })}
      />

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-lg mb-lg">
        <div className="bg-bg-secondary rounded-md p-lg shadow">
          <p className="text-sm text-text-secondary mb-xs">总计</p>
          <p className="text-2xl font-bold text-text-primary">{approvals.length}</p>
        </div>
        <div className="bg-bg-secondary rounded-md p-lg shadow">
          <p className="text-sm text-text-secondary mb-xs">待审批</p>
          <p className="text-2xl font-bold text-warning">
            {approvals.filter((a) => a.status === 'pending').length}
          </p>
        </div>
        <div className="bg-bg-secondary rounded-md p-lg shadow">
          <p className="text-sm text-text-secondary mb-xs">已批准</p>
          <p className="text-2xl font-bold text-success">
            {approvals.filter((a) => a.status === 'approved').length}
          </p>
        </div>
        <div className="bg-bg-secondary rounded-md p-lg shadow">
          <p className="text-sm text-text-secondary mb-xs">已拒绝</p>
          <p className="text-2xl font-bold text-error">
            {approvals.filter((a) => a.status === 'rejected').length}
          </p>
        </div>
      </div>

      {/* Approval Cards */}
      <div className="space-y-lg">
        {filteredApprovals.length > 0 ? (
          filteredApprovals.map((approval) => (
            <ApprovalCard
              key={approval.id}
              approval={approval}
              onApprove={approveRequest}
              onReject={rejectRequest}
            />
          ))
        ) : (
          <div className="bg-bg-secondary rounded-md p-xl text-center">
            <p className="text-text-tertiary">未找到审批记录</p>
          </div>
        )}
      </div>
    </div>
  );
}
