import Card from '@/components/common/Card';
import Badge from '@/components/common/Badge';
import Button from '@/components/common/Button';
import { Users, QrCode, Calendar } from 'lucide-react';

export default function Visitors() {
  const visitors = [
    {
      id: '1',
      name: '约翰·史密斯',
      company: 'ABC公司',
      host: '林大卫',
      visitDate: '2024-01-20',
      visitTime: '14:00',
      duration: '2小时',
      status: 'confirmed',
      purpose: '合作伙伴洽谈',
    },
    {
      id: '2',
      name: '莎拉·约翰逊',
      company: 'XYZ有限公司',
      host: '王小美',
      visitDate: '2024-01-18',
      visitTime: '10:00',
      duration: '1小时',
      status: 'completed',
      purpose: '产品演示',
    },
    {
      id: '3',
      name: '迈克尔·陈',
      company: '科技解决方案',
      host: '陈马库',
      visitDate: '2024-01-22',
      visitTime: '15:30',
      duration: '1.5小时',
      status: 'pending',
      purpose: '技术咨询',
    },
  ];

  return (
    <div>
      {/* Page Header */}
      <div className="mb-lg">
        <h1 className="text-3xl font-bold text-text-primary mb-xs">
          访客管理
        </h1>
        <p className="text-text-secondary">
          管理访客登记和通行证
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-lg mb-lg">
        <Card>
          <p className="text-sm text-text-secondary mb-xs">今日</p>
          <p className="text-2xl font-bold text-text-primary">3</p>
        </Card>
        <Card>
          <p className="text-sm text-text-secondary mb-xs">本周</p>
          <p className="text-2xl font-bold text-text-primary">12</p>
        </Card>
        <Card>
          <p className="text-sm text-text-secondary mb-xs">待确认</p>
          <p className="text-2xl font-bold text-warning">1</p>
        </Card>
        <Card>
          <p className="text-sm text-text-secondary mb-xs">已确认</p>
          <p className="text-2xl font-bold text-success">11</p>
        </Card>
      </div>

      {/* Policy Reminder */}
      <Card className="mb-lg bg-info-light border-l-4 border-info">
        <div className="flex items-start gap-md">
          <Users className="text-info mt-xs" size={24} />
          <div>
            <h3 className="font-semibold text-text-primary mb-xs">
              访客政策
            </h3>
            <ul className="text-sm text-text-secondary space-y-xs">
              <li>• 访客申请必须提前2个工作日提交</li>
              <li>• 所有访客必须在前台出示有效证件</li>
              <li>• 接待人员对访客负全程责任</li>
              <li>• 访客通行证仅在预定时间内有效</li>
            </ul>
          </div>
        </div>
      </Card>

      {/* Upcoming Visitors */}
      <Card>
        <div className="flex items-center justify-between mb-lg">
          <h2 className="text-xl font-semibold text-text-primary">
            即将到访
          </h2>
          <Button variant="primary" className="flex items-center gap-xs">
            <Calendar size={16} />
            登记新访客
          </Button>
        </div>

        <div className="space-y-md">
          {visitors.map((visitor) => (
            <div
              key={visitor.id}
              className="p-md border border-border-light rounded hover:border-admin transition-colors"
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-sm mb-xs">
                    <h3 className="font-semibold text-text-primary">
                      {visitor.name}
                    </h3>
                    <Badge variant={visitor.status as any}>
                      {visitor.status === 'confirmed' ? '已确认' : visitor.status === 'pending' ? '待确认' : '已完成'}
                    </Badge>
                  </div>
                  <div className="grid grid-cols-2 gap-sm text-sm text-text-secondary">
                    <div>
                      <span className="font-medium">公司:</span> {visitor.company}
                    </div>
                    <div>
                      <span className="font-medium">接待人:</span> {visitor.host}
                    </div>
                    <div>
                      <span className="font-medium">日期:</span> {visitor.visitDate}
                    </div>
                    <div>
                      <span className="font-medium">时间:</span> {visitor.visitTime}
                    </div>
                    <div>
                      <span className="font-medium">时长:</span> {visitor.duration}
                    </div>
                    <div>
                      <span className="font-medium">目的:</span> {visitor.purpose}
                    </div>
                  </div>
                </div>
                {visitor.status === 'confirmed' && (
                  <Button variant="outline" size="sm" className="flex items-center gap-xs">
                    <QrCode size={14} />
                    查看二维码
                  </Button>
                )}
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
