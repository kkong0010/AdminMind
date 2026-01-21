import { create } from 'zustand';
import { Approval } from '@/types';

interface ApprovalState {
  approvals: Approval[];
  filter: {
    status: 'all' | 'pending' | 'approved' | 'rejected';
    type: 'all' | 'reimbursement' | 'visitor' | 'teambuilding' | 'supplies' | 'assets';
  };
  setApprovals: (approvals: Approval[]) => void;
  setFilter: (filter: Partial<ApprovalState['filter']>) => void;
  approveRequest: (id: string) => void;
  rejectRequest: (id: string) => void;
  getFilteredApprovals: () => Approval[];
}

export const useApprovalStore = create<ApprovalState>((set, get) => ({
  approvals: [],
  filter: {
    status: 'all',
    type: 'all',
  },

  setApprovals: (approvals) => set({ approvals }),

  setFilter: (newFilter) =>
    set({ filter: { ...get().filter, ...newFilter } }),

  approveRequest: (id) =>
    set({
      approvals: get().approvals.map((approval) =>
        approval.id === id
          ? { ...approval, status: 'approved' as const }
          : approval
      ),
    }),

  rejectRequest: (id) =>
    set({
      approvals: get().approvals.map((approval) =>
        approval.id === id
          ? { ...approval, status: 'rejected' as const }
          : approval
      ),
    }),

  getFilteredApprovals: () => {
    const { approvals, filter } = get();
    return approvals.filter((approval) => {
      const statusMatch =
        filter.status === 'all' || approval.status === filter.status;
      const typeMatch =
        filter.type === 'all' || approval.type === filter.type;
      return statusMatch && typeMatch;
    });
  },
}));
