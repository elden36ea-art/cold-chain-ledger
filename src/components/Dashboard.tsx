import React from 'react';
import { Product, Sale } from '@/types';
import { 
  TrendingUp, 
  DollarSign, 
  Package, 
  AlertCircle,
  BarChart3
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { 
  ResponsiveContainer, 
  CartesianGrid, 
  XAxis, 
  YAxis, 
  Tooltip, 
  Legend,
  AreaChart,
  Area,
  LineChart,
  Line
} from 'recharts';

interface DashboardProps {
  products: Product[];
  sales: Sale[];
  showOnlyCharts?: boolean;
}

export function Dashboard({ products, sales, showOnlyCharts = false }: DashboardProps) {
  // Stats
  const totalStockValue = products.reduce((sum, p) => sum + (p.costPrice * p.stock), 0);
  const totalRevenue = sales.reduce((sum, s) => sum + s.total, 0);
  const totalProfit = sales.reduce((sum, s) => sum + s.profit, 0);
  
  const today = new Date().toISOString().split('T')[0];
  const todaySales = sales.filter(s => s.timestamp.startsWith(today));
  const todayRevenue = todaySales.reduce((sum, s) => sum + s.total, 0);
  const todayProfit = todaySales.reduce((sum, s) => sum + s.profit, 0);

  const lowStockProducts = products.filter(p => p.stock <= p.minStock);

  // Chart Data (last 7 days)
  const last7Days = Array.from({ length: 7 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (6 - i));
    return d.toISOString().split('T')[0];
  });

  const chartData = last7Days.map(date => {
    const daySales = sales.filter(s => s.timestamp.startsWith(date));
    return {
      date: new Date(date).toLocaleDateString(undefined, { weekday: 'short' }),
      revenue: daySales.reduce((sum, s) => sum + s.total, 0),
      profit: daySales.reduce((sum, s) => sum + s.profit, 0),
    };
  });

  if (showOnlyCharts) {
    return (
      <div className="space-y-6">
        <Card className="shadow-sm">
          <CardHeader>
            <CardTitle className="text-brand-blue flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-brand-orange" />
              Profit & Loss Trend (Last 7 Days)
            </CardTitle>
          </CardHeader>
          <CardContent className="h-[400px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#1e3a8a" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#1e3a8a" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorProfit" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ea580c" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#ea580c" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                />
                <Legend />
                <Area 
                  type="monotone" 
                  dataKey="revenue" 
                  name="Revenue"
                  stroke="#1e3a8a" 
                  strokeWidth={2}
                  fillOpacity={1} 
                  fill="url(#colorRevenue)" 
                />
                <Area 
                  type="monotone" 
                  dataKey="profit" 
                  name="Profit"
                  stroke="#ea580c" 
                  strokeWidth={2}
                  fillOpacity={1} 
                  fill="url(#colorProfit)" 
                />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Hero / Welcome Banner */}
      <div className="relative h-48 rounded-2xl overflow-hidden shadow-lg border border-slate-200">
        <img 
          src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/6a2bd34e-0d35-4e2d-9b0c-2b4dd8cd84bd/cold-storage-warehouse-cfe39cd8-1782559960919.webp" 
          alt="Cold Storage Warehouse" 
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-brand-blue/90 to-transparent" />
        <div className="relative h-full flex flex-col justify-center px-10 text-white">
          <h2 className="text-3xl font-black tracking-tight mb-2">Facility Overview</h2>
          <p className="text-blue-100 max-w-md">
            Welcome to the 2ET FROZEN FOODS management portal. 
            Tracking {products.length} products in inventory.
          </p>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          title="Today's Revenue" 
          value={`GH₵${todayRevenue.toFixed(2)}`} 
          subValue={`GH₵${todayProfit.toFixed(2)} profit`}
          icon={<DollarSign className="w-6 h-6 text-white" />}
          color="bg-brand-blue"
        />
        <StatCard 
          title="Total Profit" 
          value={`GH₵${totalProfit.toFixed(2)}`} 
          subValue={`${sales.length} total sales`}
          icon={<TrendingUp className="w-6 h-6 text-white" />}
          color="bg-brand-orange"
        />
        <StatCard 
          title="Inventory Value" 
          value={`GH₵${totalStockValue.toFixed(2)}`} 
          subValue={`${products.length} products`}
          icon={<Package className="w-6 h-6 text-white" />}
          color="bg-slate-800"
        />
        <StatCard 
          title="Low Stock Alert" 
          value={lowStockProducts.length.toString()} 
          subValue="needs restocking"
          icon={<AlertCircle className="w-6 h-6 text-white" />}
          color={lowStockProducts.length > 0 ? "bg-red-500" : "bg-green-500"}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Chart */}
        <Card className="lg:col-span-2 shadow-sm border-slate-200">
          <CardHeader>
            <CardTitle className="text-slate-800 flex items-center gap-2">
              <BarChart3 className="w-5 h-5 text-brand-blue" />
              Weekly Performance
            </CardTitle>
          </CardHeader>
          <CardContent className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                <Tooltip />
                <Line type="monotone" dataKey="revenue" stroke="#1e3a8a" strokeWidth={3} dot={{r: 4, fill: '#1e3a8a'}} />
                <Line type="monotone" dataKey="profit" stroke="#ea580c" strokeWidth={3} dot={{r: 4, fill: '#ea580c'}} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Low Stock List */}
        <Card className="shadow-sm border-slate-200">
          <CardHeader>
            <CardTitle className="text-slate-800 flex items-center gap-2 text-base">
              <AlertCircle className="w-4 h-4 text-red-500" />
              Low Stock Products
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {lowStockProducts.length === 0 ? (
              <div className="text-center py-10 text-slate-400 text-sm italic">
                All products are well stocked
              </div>
            ) : (
              lowStockProducts.slice(0, 5).map(product => (
                <div key={product.id} className="flex justify-between items-center p-3 rounded-lg bg-red-50 border border-red-100">
                  <div>
                    <div className="font-semibold text-sm text-slate-900">{product.name}</div>
                    <div className="text-xs text-slate-500">Current: {product.stock}</div>
                  </div>
                  <div className="text-xs font-bold text-red-600 uppercase bg-white px-2 py-1 rounded border border-red-200">
                    Min: {product.minStock}
                  </div>
                </div>
              ))
            )}
            {lowStockProducts.length > 5 && (
              <div className="text-center text-xs text-slate-500">
                + {lowStockProducts.length - 5} more items
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Recent Sales Table */}
      <Card className="shadow-sm border-slate-200">
        <CardHeader>
          <CardTitle className="text-slate-800 text-base">Recent Transactions</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-50 text-slate-500 uppercase text-[10px] font-bold">
                <tr>
                  <th className="px-6 py-3">ID</th>
                  <th className="px-6 py-3">Customer</th>
                  <th className="px-6 py-3">Amount</th>
                  <th className="px-6 py-3">Profit</th>
                  <th className="px-6 py-3">Time</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {sales.slice(0, 5).map(sale => (
                  <tr key={sale.id} className="hover:bg-slate-50/50">
                    <td className="px-6 py-4 font-mono font-medium">{sale.id}</td>
                    <td className="px-6 py-4">{sale.customerName}</td>
                    <td className="px-6 py-4 font-bold text-brand-blue">GH₵{sale.total.toFixed(2)}</td>
                    <td className="px-6 py-4 font-medium text-green-600">+GH₵{sale.profit.toFixed(2)}</td>
                    <td className="px-6 py-4 text-slate-500">
                      {new Date(sale.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </td>
                  </tr>
                ))}
                {sales.length === 0 && (
                  <tr>
                    <td colSpan={5} className="px-6 py-10 text-center text-slate-400">
                      No sales recorded yet.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function StatCard({ title, value, subValue, icon, color }: any) {
  return (
    <Card className="overflow-hidden shadow-md hover:shadow-lg transition-shadow border-none">
      <CardContent className="p-0">
        <div className="flex">
          <div className={`${color} w-1/3 flex items-center justify-center p-6`}>
            {icon}
          </div>
          <div className="flex-1 p-6 bg-white">
            <div className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">{title}</div>
            <div className="text-2xl font-black text-slate-800">{value}</div>
            <div className="text-xs text-slate-400 mt-1 flex items-center gap-1">
              {subValue}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
