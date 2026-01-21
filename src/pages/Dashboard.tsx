import {
  MessageSquare,
  ClipboardCheck,
  Clock,
  TrendingUp,
} from 'lucide-react';
import KPICard from '@/components/dashboard/KPICard';
import ActivityFeed from '@/components/dashboard/ActivityFeed';
import Card from '@/components/common/Card';
import { ActivityItem } from '@/types';

export default function Dashboard() {
  const mockActivities: ActivityItem[] = [
    {
      id: '1',
      type: 'approval',
      title: '新报销申请',
      description: '王小美提交了一笔 $85.50 的团队午餐报销申请',
      timestamp: new Date(Date.now() - 1000 * 60 * 30),
      user: '王小美',
      status: 'warning',
    },
    {
      id: '2',
      type: 'approval',
      title: '访客通行证已批准',
      description: '林大卫的 ABC 公司访客申请已通过',
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2),
      user: '林大卫',
      status: 'success',
    },
    {
      id: '3',
      type: 'message',
      title: '新团建活动申请',
      description: '陈马库想要组织第二季度团建活动',
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 5),
      user: '陈马库',
      status: 'info',
    },
    {
      id: '4',
      type: 'approval',
      title: '办公用品已送达',
      description: '库玛普的办公用品订单已送达',
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24),
      user: '库玛普',
      status: 'success',
    },
  ];

  return (
    <div className="space-y-lg">
      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-bold text-text-primary mb-xs">仪表盘</h1>
        <p className="text-text-secondary">
          欢迎回来！这是今天的工作概况
        </p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-lg">
        <KPICard
          title="今日请求"
          value={23}
          change="+12%"
          trend="up"
          icon={MessageSquare}
        />
        <KPICard
          title="待审批"
          value={8}
          change="-5%"
          trend="down"
          icon={ClipboardCheck}
        />
        <KPICard
          title="平均处理时间"
          value="2.5小时"
          change="-18%"
          trend="down"
          icon={Clock}
        />
        <KPICard
          title="完成率"
          value="94%"
          change="+3%"
          trend="up"
          icon={TrendingUp}
        />
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-lg">
        {/* Recent Activity */}
        <div className="lg:col-span-2">
          <Card>
            <h2 className="text-xl font-semibold text-text-primary mb-lg">
              最近活动
            </h2>
            <ActivityFeed activities={mockActivities} />
          </Card>
        </div>

        {/* Quick Stats */}
        <div className="space-y-lg">
          <Card>
            <h3 className="text-lg font-semibold text-text-primary mb-md">
              请求类型分布
            </h3>
            <div className="space-y-md">
              <div>
                <div className="flex justify-between mb-xs">
                  <span className="text-sm text-text-secondary">报销</span>
                  <span className="text-sm font-medium text-text-primary">45%</span>
                </div>
                <div className="h-2 bg-bg-tertiary rounded-full overflow-hidden">
                  <div className="h-full bg-admin" style={{ width: '45%' }}></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between mb-xs">
                  <span className="text-sm text-text-secondary">访客</span>
                  <span className="text-sm font-medium text-text-primary">25%</span>
                </div>
                <div className="h-2 bg-bg-tertiary rounded-full overflow-hidden">
                  <div className="h-full bg-info" style={{ width: '25%' }}></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between mb-xs">
                  <span className="text-sm text-text-secondary">团建</span>
                  <span className="text-sm font-medium text-text-primary">15%</span>
                </div>
                <div className="h-2 bg-bg-tertiary rounded-full overflow-hidden">
                  <div className="h-full bg-success" style={{ width: '15%' }}></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between mb-xs">
                  <span className="text-sm text-text-secondary">办公用品</span>
                  <span className="text-sm font-medium text-text-primary">10%</span>
                </div>
                <div className="h-2 bg-bg-tertiary rounded-full overflow-hidden">
                  <div className="h-full bg-warning" style={{ width: '10%' }}></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between mb-xs">
                  <span className="text-sm text-text-secondary">资产</span>
                  <span className="text-sm font-medium text-text-primary">5%</span>
                </div>
                <div className="h-2 bg-bg-tertiary rounded-full overflow-hidden">
                  <div className="h-full bg-error" style={{ width: '5%' }}></div>
                </div>
              </div>
            </div>
          </Card>

          <Card>
            <h3 className="text-lg font-semibold text-text-primary mb-md">
              本月统计
            </h3>
            <div className="space-y-md">
              <div className="flex justify-between">
                <span className="text-text-secondary">总请求数</span>
                <span className="font-semibold text-text-primary">156</span>
              </div>
              <div className="flex justify-between">
                <span className="text-text-secondary">已批准</span>
                <span className="font-semibold text-success">142</span>
              </div>
              <div className="flex justify-between">
                <span className="text-text-secondary">已拒绝</span>
                <span className="font-semibold text-error">8</span>
              </div>
              <div className="flex justify-between">
                <span className="text-text-secondary">待处理</span>
                <span className="font-semibold text-warning">6</span>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
