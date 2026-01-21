import Card from '@/components/common/Card';
import Badge from '@/components/common/Badge';
import Button from '@/components/common/Button';
import { Package, ShoppingCart, TrendingDown } from 'lucide-react';

export default function Supplies() {
  const supplies = [
    {
      id: '1',
      name: '白板笔',
      category: '文具',
      stock: 45,
      minStock: 20,
      unit: '支',
      lastOrder: '2024-01-10',
      status: 'in-stock',
    },
    {
      id: '2',
      name: 'A4打印纸',
      category: '纸制品',
      stock: 8,
      minStock: 10,
      unit: '包',
      lastOrder: '2024-01-05',
      status: 'low',
    },
    {
      id: '3',
      name: '便签纸',
      category: '文具',
      stock: 120,
      minStock: 30,
      unit: '本',
      lastOrder: '2024-01-12',
      status: 'in-stock',
    },
    {
      id: '4',
      name: '蓝色圆珠笔',
      category: '文具',
      stock: 5,
      minStock: 20,
      unit: '盒',
      lastOrder: '2023-12-28',
      status: 'critical',
    },
    {
      id: '5',
      name: '笔记本',
      category: '文具',
      stock: 32,
      minStock: 15,
      unit: '本',
      lastOrder: '2024-01-08',
      status: 'in-stock',
    },
  ];

  const recentOrders = [
    {
      id: '1',
      requester: '库玛普',
      items: '白板笔、便签纸',
      amount: 45.8,
      status: 'delivered',
      date: '2024-01-12',
    },
    {
      id: '2',
      requester: '林大卫',
      items: '笔记本、圆珠笔',
      amount: 28.5,
      status: 'processing',
      date: '2024-01-15',
    },
  ];

  return (
    <div>
      {/* Page Header */}
      <div className="mb-lg">
        <h1 className="text-3xl font-bold text-text-primary mb-xs">
          办公用品管理
        </h1>
        <p className="text-text-secondary">
          跟踪库存并管理用品申请
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-lg mb-lg">
        <Card>
          <p className="text-sm text-text-secondary mb-xs">总物品数</p>
          <p className="text-2xl font-bold text-text-primary">
            {supplies.length}
          </p>
        </Card>
        <Card>
          <p className="text-sm text-text-secondary mb-xs">库存不足</p>
          <p className="text-2xl font-bold text-warning">
            {supplies.filter((s) => s.status === 'low').length}
          </p>
        </Card>
        <Card>
          <p className="text-sm text-text-secondary mb-xs">严重缺货</p>
          <p className="text-2xl font-bold text-error">
            {supplies.filter((s) => s.status === 'critical').length}
          </p>
        </Card>
        <Card>
          <p className="text-sm text-text-secondary mb-xs">月度支出</p>
          <p className="text-2xl font-bold text-text-primary">$248.50</p>
        </Card>
      </div>

      {/* Alerts */}
      {supplies.some((s) => s.status === 'low' || s.status === 'critical') && (
        <Card className="mb-lg bg-warning-light border-l-4 border-warning">
          <div className="flex items-start gap-md">
            <TrendingDown className="text-warning mt-xs" size={24} />
            <div>
              <h3 className="font-semibold text-text-primary mb-xs">
                库存警告
              </h3>
              <p className="text-sm text-text-secondary">
                {supplies.filter((s) => s.status === 'critical').length} 件物品严重缺货，
                {supplies.filter((s) => s.status === 'low').length} 件物品库存不足。请及时补货。
              </p>
            </div>
          </div>
        </Card>
      )}

      {/* Inventory Table */}
      <Card className="mb-lg">
        <div className="flex items-center justify-between mb-lg">
          <h2 className="text-xl font-semibold text-text-primary">
            当前库存
          </h2>
          <Button variant="primary" className="flex items-center gap-xs">
            <ShoppingCart size={16} />
            申请用品
          </Button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border-light">
                <th className="text-left py-sm px-md text-sm font-semibold text-text-primary">
                  物品
                </th>
                <th className="text-left py-sm px-md text-sm font-semibold text-text-primary">
                  类别
                </th>
                <th className="text-left py-sm px-md text-sm font-semibold text-text-primary">
                  库存
                </th>
                <th className="text-left py-sm px-md text-sm font-semibold text-text-primary">
                  最低库存
                </th>
                <th className="text-left py-sm px-md text-sm font-semibold text-text-primary">
                  上次订购
                </th>
                <th className="text-left py-sm px-md text-sm font-semibold text-text-primary">
                  状态
                </th>
              </tr>
            </thead>
            <tbody>
              {supplies.map((item) => (
                <tr
                  key={item.id}
                  className="border-b border-border-light hover:bg-bg-tertiary"
                >
                  <td className="py-md px-md text-sm font-medium text-text-primary">
                    {item.name}
                  </td>
                  <td className="py-md px-md text-sm text-text-secondary">
                    {item.category}
                  </td>
                  <td className="py-md px-md text-sm text-text-primary">
                    {item.stock} {item.unit}
                  </td>
                  <td className="py-md px-md text-sm text-text-tertiary">
                    {item.minStock} {item.unit}
                  </td>
                  <td className="py-md px-md text-sm text-text-secondary">
                    {item.lastOrder}
                  </td>
                  <td className="py-md px-md">
                    <Badge
                      variant={
                        item.status === 'in-stock'
                          ? 'success'
                          : item.status === 'low'
                          ? 'warning'
                          : 'error'
                      }
                    >
                      {item.status === 'in-stock' ? '充足' : item.status === 'low' ? '偏低' : '缺货'}
                    </Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Recent Orders */}
      <Card>
        <h2 className="text-xl font-semibold text-text-primary mb-lg">
          最近订单
        </h2>
        <div className="space-y-md">
          {recentOrders.map((order) => (
            <div
              key={order.id}
              className="flex items-center justify-between p-md border border-border-light rounded hover:border-admin transition-colors"
            >
              <div className="flex-1">
                <div className="flex items-center gap-sm mb-xs">
                  <Package size={16} className="text-admin" />
                  <h3 className="font-semibold text-text-primary">
                    {order.requester}
                  </h3>
                  <Badge variant={order.status as any}>
                    {order.status === 'delivered' ? '已送达' : '处理中'}
                  </Badge>
                </div>
                <p className="text-sm text-text-secondary">{order.items}</p>
              </div>
              <div className="text-right">
                <p className="font-semibold text-text-primary">
                  ${order.amount.toFixed(2)}
                </p>
                <p className="text-xs text-text-tertiary">{order.date}</p>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
