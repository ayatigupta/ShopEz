import { useState } from 'react';
import { motion } from 'motion/react';
import { 
  LayoutDashboard, 
  Package, 
  Users, 
  ShoppingCart, 
  FileText, 
  ShieldAlert,
  Plus,
  Search,
  MoreVertical,
  ArrowUpRight,
  ArrowDownRight
} from 'lucide-react';
import { PRODUCTS, API_LOGS, SECURITY_INCIDENTS } from '../constants';
import { Button } from '../components/UI';

export const AdminDashboardView = () => {
  const [activeTab, setActiveTab] = useState('overview');

  const stats = [
    { label: 'Total Sales', value: '$12,450', change: '+12.5%', icon: ShoppingCart, color: 'blue' },
    { label: 'Active Users', value: '1,240', change: '+5.2%', icon: Users, color: 'green' },
    { label: 'New Orders', value: '48', change: '-2.4%', icon: Package, color: 'orange' },
    { label: 'Incidents', value: '2', change: '0%', icon: ShieldAlert, color: 'red' }
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="max-w-7xl mx-auto px-4 pb-20"
    >
      <div className="flex flex-col md:flex-row gap-8">
        {/* Sidebar */}
        <aside className="w-full md:w-64 space-y-2">
          {[
            { id: 'overview', label: 'Overview', icon: LayoutDashboard },
            { id: 'products', label: 'Manage Products', icon: Package },
            { id: 'users', label: 'Manage Users', icon: Users },
            { id: 'orders', label: 'View Orders', icon: ShoppingCart },
            { id: 'logs', label: 'API Logs', icon: FileText },
            { id: 'security', label: 'Security Incidents', icon: ShieldAlert }
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                activeTab === item.id ? 'bg-shopez-primary text-white' : 'hover:bg-shopez-bg text-shopez-secondary'
              }`}
            >
              <item.icon size={18} />
              {item.label}
            </button>
          ))}
        </aside>

        {/* Content */}
        <div className="flex-1 space-y-8">
          <div className="flex items-center justify-between">
            <h1 className="text-3xl font-serif font-bold capitalize">{activeTab.replace('-', ' ')}</h1>
            <div className="flex gap-4">
              <Button variant="ghost" className="hidden sm:block">Export Data</Button>
              <Button className="flex items-center gap-2">
                <Plus size={18} /> Add New
              </Button>
            </div>
          </div>

          {activeTab === 'overview' && (
            <div className="space-y-8">
              {/* Stats Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map((stat, i) => (
                  <div key={i} className="bg-white p-6 rounded-2xl shopez-border shopez-shadow space-y-4">
                    <div className="flex items-center justify-between">
                      <div className={`p-3 rounded-xl bg-${stat.color}-50 text-${stat.color}-600`}>
                        <stat.icon size={20} />
                      </div>
                      <span className={`text-xs font-bold flex items-center gap-1 ${stat.change.startsWith('+') ? 'text-shopez-success' : 'text-shopez-danger'}`}>
                        {stat.change.startsWith('+') ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}
                        {stat.change}
                      </span>
                    </div>
                    <div>
                      <p className="text-xs text-shopez-secondary font-bold uppercase tracking-widest">{stat.label}</p>
                      <h3 className="text-2xl font-bold mt-1">{stat.value}</h3>
                    </div>
                  </div>
                ))}
              </div>

              {/* Recent Activity Table */}
              <div className="bg-white rounded-2xl shopez-border shopez-shadow overflow-hidden">
                <div className="p-6 border-b shopez-border flex items-center justify-between">
                  <h3 className="font-serif font-bold">Recent API Activity</h3>
                  <button className="text-xs font-bold text-shopez-primary uppercase tracking-widest">View All</button>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm">
                    <thead className="bg-shopez-bg text-shopez-secondary uppercase text-[10px] font-bold tracking-widest">
                      <tr>
                        <th className="px-6 py-4">Timestamp</th>
                        <th className="px-6 py-4">Method</th>
                        <th className="px-6 py-4">Endpoint</th>
                        <th className="px-6 py-4">Status</th>
                        <th className="px-6 py-4">User</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y shopez-border">
                      {API_LOGS.map((log) => (
                        <tr key={log.id} className="hover:bg-shopez-bg transition-colors">
                          <td className="px-6 py-4 font-mono text-xs">{log.timestamp}</td>
                          <td className="px-6 py-4">
                            <span className={`px-2 py-1 rounded text-[10px] font-bold ${log.method === 'GET' ? 'bg-blue-50 text-blue-600' : 'bg-green-50 text-green-600'}`}>
                              {log.method}
                            </span>
                          </td>
                          <td className="px-6 py-4 text-shopez-secondary">{log.endpoint}</td>
                          <td className="px-6 py-4">
                            <span className={`font-bold ${log.status >= 400 ? 'text-shopez-danger' : 'text-shopez-success'}`}>
                              {log.status}
                            </span>
                          </td>
                          <td className="px-6 py-4 text-shopez-secondary">{log.userId || 'Anonymous'}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'security' && (
            <div className="space-y-6">
              {SECURITY_INCIDENTS.map((inc) => (
                <div key={inc.id} className={`p-6 rounded-2xl bg-white shopez-border shopez-shadow border-l-4 ${
                  inc.severity === 'high' ? 'border-l-shopez-danger' : 'border-l-shopez-accent'
                }`}>
                  <div className="flex items-start justify-between">
                    <div className="space-y-1">
                      <div className="flex items-center gap-3">
                        <h3 className="font-bold text-lg">{inc.type}</h3>
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-widest ${
                          inc.severity === 'high' ? 'bg-red-50 text-shopez-danger' : 'bg-orange-50 text-shopez-accent'
                        }`}>
                          {inc.severity} Priority
                        </span>
                      </div>
                      <p className="text-sm text-shopez-secondary">{inc.details}</p>
                      <p className="text-[10px] text-shopez-secondary font-mono pt-2">{inc.timestamp}</p>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className={`text-xs font-bold uppercase tracking-widest ${
                        inc.status === 'resolved' ? 'text-shopez-success' : 'text-shopez-accent'
                      }`}>
                        {inc.status}
                      </span>
                      <button className="p-2 hover:bg-shopez-bg rounded-lg"><MoreVertical size={18} /></button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'products' && (
            <div className="bg-white rounded-2xl shopez-border shopez-shadow overflow-hidden">
              <div className="p-6 border-b shopez-border flex items-center justify-between gap-4">
                <div className="relative flex-1 max-w-md">
                  <input 
                    type="text" 
                    placeholder="Search products..." 
                    className="w-full pl-10 pr-4 py-2 rounded-xl bg-shopez-bg border-none text-sm"
                  />
                  <Search className="absolute left-3 top-2.5 text-shopez-secondary" size={18} />
                </div>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="bg-shopez-bg text-shopez-secondary uppercase text-[10px] font-bold tracking-widest">
                    <tr>
                      <th className="px-6 py-4">Product</th>
                      <th className="px-6 py-4">Category</th>
                      <th className="px-6 py-4">Price</th>
                      <th className="px-6 py-4">Stock</th>
                      <th className="px-6 py-4">Status</th>
                      <th className="px-6 py-4">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y shopez-border">
                    {PRODUCTS.map((p) => (
                      <tr key={p.id} className="hover:bg-shopez-bg transition-colors">
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <img src={p.images[0]} className="w-10 h-10 rounded-lg object-cover" />
                            <span className="font-bold">{p.name}</span>
                          </div>
                        </td>
                        <td className="px-6 py-4 text-shopez-secondary">{p.category}</td>
                        <td className="px-6 py-4 font-bold">${p.price}</td>
                        <td className="px-6 py-4">{p.stock}</td>
                        <td className="px-6 py-4">
                          <span className={`px-2 py-1 rounded text-[10px] font-bold ${p.stock > 0 ? 'bg-green-50 text-shopez-success' : 'bg-red-50 text-shopez-danger'}`}>
                            {p.stock > 0 ? 'In Stock' : 'Out of Stock'}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <button className="text-shopez-primary font-bold hover:underline">Edit</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
};
