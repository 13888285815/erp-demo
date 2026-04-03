import React, { useState } from 'react';
import { ShoppingBag, Plus, Search, Edit2, Eye, TrendingUp, Users, DollarSign } from 'lucide-react';

interface RetailOrder {
  id: string;
  orderNo: string;
  customer: string;
  items: number;
  amount: number;
  status: 'pending' | 'processing' | 'completed' | 'refunded';
  paymentMethod: string;
  createdAt: string;
}

const mockOrders: RetailOrder[] = [
  { id: '1', orderNo: 'RO20240320001', customer: '张三', items: 3, amount: 1250, status: 'completed', paymentMethod: '微信支付', createdAt: '2024-03-20 14:30' },
  { id: '2', orderNo: 'RO20240320002', customer: '李四', items: 2, amount: 899, status: 'processing', paymentMethod: '支付宝', createdAt: '2024-03-20 15:20' },
  { id: '3', orderNo: 'RO20240320003', customer: '王五', items: 5, amount: 3200, status: 'pending', paymentMethod: '现金', createdAt: '2024-03-20 16:00' },
];

const RetailPage: React.FC = () => {
  const [orders] = useState<RetailOrder[]>(mockOrders);
  const [searchTerm, setSearchTerm] = useState('');

  const statusLabels: Record<string, string> = {
    pending: '待处理',
    processing: '处理中',
    completed: '已完成',
    refunded: '已退款',
  };

  const statusStyles: Record<string, string> = {
    pending: 'bg-yellow-100 text-yellow-800',
    processing: 'bg-blue-100 text-blue-800',
    completed: 'bg-green-100 text-green-800',
    refunded: 'bg-red-100 text-red-800',
  };

  const filteredOrders = orders.filter(o => 
    o.orderNo.toLowerCase().includes(searchTerm.toLowerCase()) ||
    o.customer.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">零售管理</h1>
          <p className="text-gray-500 mt-1">管理零售订单、销售数据和客户信息</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
          <Plus size={16} />
          新建订单
        </button>
      </div>

      <div className="grid grid-cols-4 gap-4">
        <div className="bg-white rounded-xl p-4 border border-gray-200">
          <div className="text-sm text-gray-500">今日订单</div>
          <div className="text-xl font-bold text-gray-900">{orders.length}</div>
        </div>
        <div className="bg-white rounded-xl p-4 border border-gray-200">
          <div className="text-sm text-gray-500">今日销售额</div>
          <div className="text-xl font-bold text-green-600">¥{orders.reduce((s, o) => s + o.amount, 0).toLocaleString()}</div>
        </div>
        <div className="bg-white rounded-xl p-4 border border-gray-200">
          <div className="text-sm text-gray-500">客单价</div>
          <div className="text-xl font-bold text-gray-900">¥{(orders.reduce((s, o) => s + o.amount, 0) / orders.length).toFixed(0)}</div>
        </div>
        <div className="bg-white rounded-xl p-4 border border-gray-200">
          <div className="text-sm text-gray-500">服务客户</div>
          <div className="text-xl font-bold text-gray-900">{new Set(orders.map(o => o.customer)).size}</div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200">
        <div className="p-4 border-b border-gray-200">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input
              type="text"
              placeholder="搜索订单号或客户..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">订单号</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">客户</th>
                <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase">商品数</th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">金额</th>
                <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase">状态</th>
                <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase">操作</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filteredOrders.map((order) => (
                <tr key={order.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 font-mono text-sm text-blue-600">{order.orderNo}</td>
                  <td className="px-6 py-4 text-sm text-gray-900">{order.customer}</td>
                  <td className="px-6 py-4 text-center text-sm text-gray-600">{order.items} 件</td>
                  <td className="px-6 py-4 text-right font-medium text-gray-900">¥{order.amount.toLocaleString()}</td>
                  <td className="px-6 py-4 text-center">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${statusStyles[order.status]}`}>
                      {statusLabels[order.status]}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center justify-center gap-2">
                      <button className="p-1.5 text-gray-500 hover:text-blue-600 hover:bg-blue-50 rounded">
                        <Eye size={16} />
                      </button>
                      <button className="p-1.5 text-gray-500 hover:text-green-600 hover:bg-green-50 rounded">
                        <Edit2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default RetailPage;
