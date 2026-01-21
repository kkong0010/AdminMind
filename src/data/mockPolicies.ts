import { Policy } from '@/types';

export const mockPolicies: Policy[] = [
  {
    id: 'pol-1',
    scenario: 'reimbursement',
    policyKey: 'max_meal_amount',
    policyValue: 100,
    description: 'Maximum reimbursement for team meals is $100 SGD per person',
    effectiveFrom: new Date('2024-01-01'),
  },
  {
    id: 'pol-2',
    scenario: 'reimbursement',
    policyKey: 'max_transport_amount',
    policyValue: 80,
    description: 'Maximum reimbursement for transport is $80 SGD per trip',
    effectiveFrom: new Date('2024-01-01'),
  },
  {
    id: 'pol-3',
    scenario: 'teambuilding',
    policyKey: 'budget_per_person',
    policyValue: 120,
    description: 'Team building budget is $120 SGD per person per quarter',
    effectiveFrom: new Date('2024-01-01'),
  },
  {
    id: 'pol-4',
    scenario: 'visitor',
    policyKey: 'advance_notice_days',
    policyValue: 2,
    description: 'Visitor requests must be submitted at least 2 business days in advance',
    effectiveFrom: new Date('2024-01-01'),
  },
  {
    id: 'pol-5',
    scenario: 'supplies',
    policyKey: 'max_order_value',
    policyValue: 200,
    description: 'Office supplies orders above $200 require manager approval',
    effectiveFrom: new Date('2024-01-01'),
  },
];
