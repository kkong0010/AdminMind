import Card from '@/components/common/Card';
import Badge from '@/components/common/Badge';
import Button from '@/components/common/Button';
import { Receipt, Download } from 'lucide-react';

export default function Reimbursement() {
  const reimbursements = [
    {
      id: '1',
      employee: '王小美',
      amount: 85.5,
      category: '餐饮',
      description: '在滨海湾餐厅的团队午餐',
      date: '2024-01-15',
      status: 'pending',
      receipt: 'receipt-001.pdf',
    },
    {
      id: '2',
      employee: '林大卫',
      amount: 42.0,
      category: '交通',
      description: '去客户会议的出租车',
      date: '2024-01-14',
      status: 'approved',
      receipt: 'receipt-002.pdf',
    },
    {
      id: '3',
      employee: '库玛普',
      amount: 120.0,
      category: '办公用品',
      description: '从 Popular 购买的办公用品',
      date: '2024-01-13',
      status: 'approved',
      receipt: 'receipt-003.pdf',
    },
  ];

  return (
    <div>
      {/* Page Header */}
      <div className="mb-lg">
        <h1 className="text-3xl font-bold text-text-primary mb-xs">
          报销管理
        </h1>
        <p className="text-text-secondary">
          跟踪和管理员工报销申请
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-lg mb-lg">
        <Card>
          <p className="text-sm text-text-secondary mb-xs">本月</p>
          <p className="text-2xl font-bold text-text-primary">$2,450.50</p>
        </Card>
        <Card>
          <p className="text-sm text-text-secondary mb-xs">待审批</p>
          <p className="text-2xl font-bold text-warning">$85.50</p>
        </Card>
        <Card>
          <p className="text-sm text-text-secondary mb-xs">已批准</p>
          <p className="text-2xl font-bold text-success">$2,365.00</p>
        </Card>
        <Card>
          <p className="text-sm text-text-secondary mb-xs">平均金额</p>
          <p className="text-2xl font-bold text-text-primary">$82.00</p>
        </Card>
      </div>

      {/* Policy Reminder */}
      <Card className="mb-lg bg-admin-lighter border-l-4 border-admin">
        <div className="flex items-start gap-md">
          <Receipt className="text-admin mt-xs" size={24} />
          <div>
            <h3 className="font-semibold text-text-primary mb-xs">
              报销政策
            </h3>
            <ul className="text-sm text-text-secondary space-y-xs">
              <li>• 最高餐饮报销：每人 $100 新币</li>
              <li>• 最高交通报销：每次 $80 新币</li>
              <li>• 收据必须在 30 天内提交</li>
              <li>• 所有收据必须清晰可读</li>
            </ul>
          </div>
        </div>
      </Card>

      {/* Reimbursement List */}
      <Card>
        <h2 className="text-xl font-semibold text-text-primary mb-lg">
          最近报销记录
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border-light">
                <th className="text-left py-sm px-md text-sm font-semibold text-text-primary">
                  员工
                </th>
                <th className="text-left py-sm px-md text-sm font-semibold text-text-primary">
                  类别
                </th>
                <th className="text-left py-sm px-md text-sm font-semibold text-text-primary">
                  说明
                </th>
                <th className="text-left py-sm px-md text-sm font-semibold text-text-primary">
                  金额
                </th>
                <th className="text-left py-sm px-md text-sm font-semibold text-text-primary">
                  日期
                </th>
                <th className="text-left py-sm px-md text-sm font-semibold text-text-primary">
                  状态
                </th>
                <th className="text-left py-sm px-md text-sm font-semibold text-text-primary">
                  操作
                </th>
              </tr>
            </thead>
            <tbody>
              {reimbursements.map((item) => (
                <tr key={item.id} className="border-b border-border-light hover:bg-bg-tertiary">
                  <td className="py-md px-md text-sm text-text-primary">
                    {item.employee}
                  </td>
                  <td className="py-md px-md text-sm text-text-secondary">
                    {item.category}
                  </td>
                  <td className="py-md px-md text-sm text-text-secondary">
                    {item.description}
                  </td>
                  <td className="py-md px-md text-sm font-semibold text-text-primary">
                    ${item.amount.toFixed(2)}
                  </td>
                  <td className="py-md px-md text-sm text-text-secondary">
                    {item.date}
                  </td>
                  <td className="py-md px-md">
                    <Badge variant={item.status as any}>{item.status}</Badge>
                  </td>
                  <td className="py-md px-md">
                    <Button variant="outline" size="sm" className="flex items-center gap-xs">
                      <Download size={14} />
                      收据
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
