export interface User {
  id: string;
  name: string;
  email: string;
  role: 'employee' | 'manager' | 'admin';
  department: string;
  avatar?: string;
}

export interface Message {
  id: string;
  conversationId: string;
  sender: 'user' | 'agent' | 'system';
  content: string;
  timestamp: Date;
  attachments?: Attachment[];
}

export interface Attachment {
  id: string;
  name: string;
  url: string;
  type: string;
  size: number;
}

export interface Conversation {
  id: string;
  userId: string;
  scenario: 'reimbursement' | 'visitor' | 'teambuilding' | 'supplies' | 'assets';
  status: 'active' | 'completed' | 'archived';
  title: string;
  lastMessage?: string;
  lastMessageTime?: Date;
  unreadCount: number;
}

export interface Approval {
  id: string;
  type: 'reimbursement' | 'visitor' | 'teambuilding' | 'supplies' | 'assets';
  requestId: string;
  requester: string;
  requesterId: string;
  approver: string;
  approverId: string;
  status: 'pending' | 'approved' | 'rejected';
  title: string;
  description: string;
  amount?: number;
  submittedAt: Date;
  timeAgo: string;
  metadata?: Record<string, any>;
}

export interface ReimbursementRequest {
  id: string;
  userId: string;
  amount: number;
  currency: 'SGD' | 'USD' | 'EUR';
  category: 'meal' | 'transport' | 'supplies' | 'other';
  description: string;
  receiptUrl?: string;
  status: 'draft' | 'pending' | 'approved' | 'rejected' | 'paid';
  submittedAt?: Date;
  approvedAt?: Date;
  paidAt?: Date;
}

export interface Policy {
  id: string;
  scenario: string;
  policyKey: string;
  policyValue: any;
  description: string;
  effectiveFrom: Date;
}

export interface KPIStat {
  title: string;
  value: string | number;
  change?: string;
  trend?: 'up' | 'down';
  icon: string;
}

export interface ActivityItem {
  id: string;
  type: 'approval' | 'message' | 'system';
  title: string;
  description: string;
  timestamp: Date;
  user?: string;
  status?: 'success' | 'warning' | 'error' | 'info';
}
