import Card from '@/components/common/Card';
import Badge from '@/components/common/Badge';
import Button from '@/components/common/Button';
import { PartyPopper, Calendar, DollarSign } from 'lucide-react';

export default function TeamBuilding() {
  const events = [
    {
      id: '1',
      title: '第二季度工程团队攀岩',
      department: '工程部',
      organizer: '陈马库',
      date: '2024-02-15',
      participants: 15,
      budget: 1200,
      status: 'planned',
      venue: '攀岩中心',
      activity: '室内攀岩 + 晚餐',
    },
    {
      id: '2',
      title: '市场部密室逃脱',
      department: '市场部',
      organizer: '王小美',
      date: '2024-01-28',
      participants: 8,
      budget: 480,
      status: 'confirmed',
      venue: '密室逃脱',
      activity: '密室逃脱挑战',
    },
    {
      id: '3',
      title: '全员沙滩烧烤',
      department: '全体部门',
      organizer: '陈莎莎',
      date: '2024-03-10',
      participants: 45,
      budget: 3600,
      status: 'planning',
      venue: '东海岸公园',
      activity: '沙滩烧烤 + 游戏',
    },
  ];

  const budgetUsed = 2160;
  const budgetTotal = 5400;
  const budgetPercentage = (budgetUsed / budgetTotal) * 100;

  return (
    <div>
      {/* Page Header */}
      <div className="mb-lg">
        <h1 className="text-3xl font-bold text-text-primary mb-xs">
          团建活动
        </h1>
        <p className="text-text-secondary">
          计划和管理团队建设活动
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-lg mb-lg">
        <Card>
          <p className="text-sm text-text-secondary mb-xs">即将举办</p>
          <p className="text-2xl font-bold text-text-primary">3</p>
        </Card>
        <Card>
          <p className="text-sm text-text-secondary mb-xs">总参与人数</p>
          <p className="text-2xl font-bold text-text-primary">68</p>
        </Card>
        <Card>
          <p className="text-sm text-text-secondary mb-xs">已使用预算</p>
          <p className="text-2xl font-bold text-warning">${budgetUsed}</p>
        </Card>
        <Card>
          <p className="text-sm text-text-secondary mb-xs">剩余预算</p>
          <p className="text-2xl font-bold text-success">${budgetTotal - budgetUsed}</p>
        </Card>
      </div>

      {/* Budget Overview */}
      <Card className="mb-lg">
        <div className="flex items-center gap-md mb-md">
          <DollarSign className="text-admin" size={24} />
          <div className="flex-1">
            <h3 className="font-semibold text-text-primary mb-xs">
              季度预算使用情况
            </h3>
            <div className="flex items-center gap-sm text-sm text-text-secondary">
              <span>${budgetUsed} / ${budgetTotal}</span>
              <span>•</span>
              <span>已使用 {budgetPercentage.toFixed(0)}%</span>
            </div>
          </div>
        </div>
        <div className="h-4 bg-bg-tertiary rounded-full overflow-hidden">
          <div
            className="h-full bg-admin transition-all"
            style={{ width: `${budgetPercentage}%` }}
          ></div>
        </div>
      </Card>

      {/* Policy Reminder */}
      <Card className="mb-lg bg-success-light border-l-4 border-success">
        <div className="flex items-start gap-md">
          <PartyPopper className="text-success mt-xs" size={24} />
          <div>
            <h3 className="font-semibold text-text-primary mb-xs">
              团建政策
            </h3>
            <ul className="text-sm text-text-secondary space-y-xs">
              <li>• 预算：每人每季度 $120 新币</li>
              <li>• 活动必须提前2周提交审批</li>
              <li>• 鼓励所有员工参与</li>
              <li>• 活动应促进团队凝聚力和协作</li>
            </ul>
          </div>
        </div>
      </Card>

      {/* Events List */}
      <Card>
        <div className="flex items-center justify-between mb-lg">
          <h2 className="text-xl font-semibold text-text-primary">
            已安排活动
          </h2>
          <Button variant="primary" className="flex items-center gap-xs">
            <Calendar size={16} />
            计划新活动
          </Button>
        </div>

        <div className="space-y-md">
          {events.map((event) => (
            <div
              key={event.id}
              className="p-lg border border-border-light rounded hover:border-admin transition-colors"
            >
              <div className="flex items-start justify-between mb-md">
                <div>
                  <div className="flex items-center gap-sm mb-xs">
                    <h3 className="text-lg font-semibold text-text-primary">
                      {event.title}
                    </h3>
                    <Badge variant={event.status as any}>
                      {event.status === 'planned' ? '已计划' : event.status === 'confirmed' ? '已确认' : '筹备中'}
                    </Badge>
                  </div>
                  <p className="text-sm text-text-secondary">
                    组织者: {event.organizer} • {event.department}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-xl font-bold text-admin">${event.budget}</p>
                  <p className="text-xs text-text-tertiary">
                    ${(event.budget / event.participants).toFixed(2)}/人
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-md text-sm">
                <div>
                  <p className="text-text-tertiary mb-xs">日期</p>
                  <p className="text-text-primary font-medium">{event.date}</p>
                </div>
                <div>
                  <p className="text-text-tertiary mb-xs">参与人数</p>
                  <p className="text-text-primary font-medium">{event.participants}</p>
                </div>
                <div>
                  <p className="text-text-tertiary mb-xs">地点</p>
                  <p className="text-text-primary font-medium">{event.venue}</p>
                </div>
                <div>
                  <p className="text-text-tertiary mb-xs">活动</p>
                  <p className="text-text-primary font-medium">{event.activity}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
