import Card from '@/components/common/Card';
import Badge from '@/components/common/Badge';
import Button from '@/components/common/Button';
import { Monitor, Laptop, Smartphone, Wrench } from 'lucide-react';

export default function Assets() {
  const assets = [
    {
      id: '1',
      name: 'MacBook Pro 16"',
      category: '笔记本电脑',
      assetTag: 'LAP-001',
      assignedTo: '林大卫',
      department: '销售部',
      purchaseDate: '2023-06-15',
      status: 'assigned',
      condition: 'good',
      value: 3500,
    },
    {
      id: '2',
      name: 'Dell显示器 27"',
      category: '显示器',
      assetTag: 'MON-012',
      assignedTo: '王小美',
      department: '市场部',
      purchaseDate: '2023-08-20',
      status: 'assigned',
      condition: 'excellent',
      value: 450,
    },
    {
      id: '3',
      name: 'iPhone 14 Pro',
      category: '手机',
      assetTag: 'PHN-008',
      assignedTo: null,
      department: null,
      purchaseDate: '2023-11-10',
      status: 'available',
      condition: 'good',
      value: 1200,
    },
    {
      id: '4',
      name: 'MacBook Air M2',
      category: '笔记本电脑',
      assetTag: 'LAP-015',
      assignedTo: '陈马库',
      department: '工程部',
      purchaseDate: '2020-03-12',
      status: 'maintenance',
      condition: 'fair',
      value: 1800,
    },
    {
      id: '5',
      name: 'iPad Pro 12.9"',
      category: '平板电脑',
      assetTag: 'TAB-003',
      assignedTo: '库玛普',
      department: '工程部',
      purchaseDate: '2023-09-05',
      status: 'assigned',
      condition: 'excellent',
      value: 1100,
    },
  ];

  const assetsByCategory = {
    '笔记本电脑': assets.filter((a) => a.category === '笔记本电脑').length,
    '显示器': assets.filter((a) => a.category === '显示器').length,
    '手机': assets.filter((a) => a.category === '手机').length,
    '平板电脑': assets.filter((a) => a.category === '平板电脑').length,
  };

  const totalValue = assets.reduce((sum, asset) => sum + asset.value, 0);

  return (
    <div>
      {/* Page Header */}
      <div className="mb-lg">
        <h1 className="text-3xl font-bold text-text-primary mb-xs">
          资产管理
        </h1>
        <p className="text-text-secondary">
          跟踪和管理公司资产与设备
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-lg mb-lg">
        <Card>
          <p className="text-sm text-text-secondary mb-xs">总资产数</p>
          <p className="text-2xl font-bold text-text-primary">{assets.length}</p>
        </Card>
        <Card>
          <p className="text-sm text-text-secondary mb-xs">已分配</p>
          <p className="text-2xl font-bold text-success">
            {assets.filter((a) => a.status === 'assigned').length}
          </p>
        </Card>
        <Card>
          <p className="text-sm text-text-secondary mb-xs">可用</p>
          <p className="text-2xl font-bold text-info">
            {assets.filter((a) => a.status === 'available').length}
          </p>
        </Card>
        <Card>
          <p className="text-sm text-text-secondary mb-xs">总价值</p>
          <p className="text-2xl font-bold text-text-primary">
            ${totalValue.toLocaleString()}
          </p>
        </Card>
      </div>

      {/* Assets by Category */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-lg mb-lg">
        <Card className="flex items-center gap-md">
          <div className="w-12 h-12 bg-admin-lighter rounded-lg flex items-center justify-center">
            <Laptop className="text-admin" size={24} />
          </div>
          <div>
            <p className="text-sm text-text-secondary">笔记本电脑</p>
            <p className="text-xl font-bold text-text-primary">
              {assetsByCategory['笔记本电脑']}
            </p>
          </div>
        </Card>
        <Card className="flex items-center gap-md">
          <div className="w-12 h-12 bg-info-light rounded-lg flex items-center justify-center">
            <Monitor className="text-info" size={24} />
          </div>
          <div>
            <p className="text-sm text-text-secondary">显示器</p>
            <p className="text-xl font-bold text-text-primary">
              {assetsByCategory['显示器']}
            </p>
          </div>
        </Card>
        <Card className="flex items-center gap-md">
          <div className="w-12 h-12 bg-success-light rounded-lg flex items-center justify-center">
            <Smartphone className="text-success" size={24} />
          </div>
          <div>
            <p className="text-sm text-text-secondary">手机</p>
            <p className="text-xl font-bold text-text-primary">
              {assetsByCategory['手机']}
            </p>
          </div>
        </Card>
        <Card className="flex items-center gap-md">
          <div className="w-12 h-12 bg-warning-light rounded-lg flex items-center justify-center">
            <Monitor className="text-warning" size={24} />
          </div>
          <div>
            <p className="text-sm text-text-secondary">平板电脑</p>
            <p className="text-xl font-bold text-text-primary">
              {assetsByCategory['平板电脑']}
            </p>
          </div>
        </Card>
      </div>

      {/* Maintenance Alert */}
      {assets.some((a) => a.status === 'maintenance') && (
        <Card className="mb-lg bg-warning-light border-l-4 border-warning">
          <div className="flex items-start gap-md">
            <Wrench className="text-warning mt-xs" size={24} />
            <div>
              <h3 className="font-semibold text-text-primary mb-xs">
                维护提醒
              </h3>
              <p className="text-sm text-text-secondary">
                {assets.filter((a) => a.status === 'maintenance').length} 件资产正在维护中，请定期查看更新。
              </p>
            </div>
          </div>
        </Card>
      )}

      {/* Assets Table */}
      <Card>
        <div className="flex items-center justify-between mb-lg">
          <h2 className="text-xl font-semibold text-text-primary">
            资产清单
          </h2>
          <Button variant="primary">添加新资产</Button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border-light">
                <th className="text-left py-sm px-md text-sm font-semibold text-text-primary">
                  资产编号
                </th>
                <th className="text-left py-sm px-md text-sm font-semibold text-text-primary">
                  名称
                </th>
                <th className="text-left py-sm px-md text-sm font-semibold text-text-primary">
                  类别
                </th>
                <th className="text-left py-sm px-md text-sm font-semibold text-text-primary">
                  分配给
                </th>
                <th className="text-left py-sm px-md text-sm font-semibold text-text-primary">
                  部门
                </th>
                <th className="text-left py-sm px-md text-sm font-semibold text-text-primary">
                  状态
                </th>
                <th className="text-left py-sm px-md text-sm font-semibold text-text-primary">
                  状况
                </th>
                <th className="text-left py-sm px-md text-sm font-semibold text-text-primary">
                  价值
                </th>
              </tr>
            </thead>
            <tbody>
              {assets.map((asset) => (
                <tr
                  key={asset.id}
                  className="border-b border-border-light hover:bg-bg-tertiary"
                >
                  <td className="py-md px-md text-sm font-mono text-text-secondary">
                    {asset.assetTag}
                  </td>
                  <td className="py-md px-md text-sm font-medium text-text-primary">
                    {asset.name}
                  </td>
                  <td className="py-md px-md text-sm text-text-secondary">
                    {asset.category}
                  </td>
                  <td className="py-md px-md text-sm text-text-primary">
                    {asset.assignedTo || '-'}
                  </td>
                  <td className="py-md px-md text-sm text-text-secondary">
                    {asset.department || '-'}
                  </td>
                  <td className="py-md px-md">
                    <Badge
                      variant={
                        asset.status === 'assigned'
                          ? 'success'
                          : asset.status === 'available'
                          ? 'info'
                          : 'warning'
                      }
                    >
                      {asset.status === 'assigned' ? '已分配' : asset.status === 'available' ? '可用' : '维护中'}
                    </Badge>
                  </td>
                  <td className="py-md px-md">
                    <Badge
                      variant={
                        asset.condition === 'excellent'
                          ? 'success'
                          : asset.condition === 'good'
                          ? 'info'
                          : 'warning'
                      }
                    >
                      {asset.condition === 'excellent' ? '优秀' : asset.condition === 'good' ? '良好' : '一般'}
                    </Badge>
                  </td>
                  <td className="py-md px-md text-sm font-semibold text-text-primary">
                    ${asset.value.toLocaleString()}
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
