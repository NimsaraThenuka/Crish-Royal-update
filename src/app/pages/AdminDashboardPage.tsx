import { motion } from 'motion/react';
import { Package, FileText, Gem, TrendingUp } from 'lucide-react';
import { AdminLayout } from '@/app/components/AdminLayout';
import { allProducts } from '@/app/data/products';
import { useEffect, useState } from 'react';

export function AdminDashboardPage() {
  const [blogCount, setBlogCount] = useState(0);
  const [productCount, setProductCount] = useState(allProducts.length);

  useEffect(() => {
    const blogs = JSON.parse(localStorage.getItem('blogPosts') || '[]');
    setBlogCount(blogs.length);

    const products = JSON.parse(localStorage.getItem('products') || JSON.stringify(allProducts));
    setProductCount(products.length);
  }, []);

  const stats = [
    {
      icon: Package,
      label: 'Total Products',
      value: productCount,
      color: 'from-teal-500 to-teal-600',
      bgColor: 'bg-teal-500/20',
      borderColor: 'border-teal-500/50',
    },
    {
      icon: FileText,
      label: 'Blog Posts',
      value: blogCount,
      color: 'from-purple-500 to-purple-600',
      bgColor: 'bg-purple-500/20',
      borderColor: 'border-purple-500/50',
    },
    {
      icon: Gem,
      label: 'Gem Products',
      value: allProducts.filter((p) => p.type === 'gem').length,
      color: 'from-blue-500 to-blue-600',
      bgColor: 'bg-blue-500/20',
      borderColor: 'border-blue-500/50',
    },
    {
      icon: TrendingUp,
      label: 'Jewelry Items',
      value: allProducts.filter((p) => p.type === 'jewelry').length,
      color: 'from-pink-500 to-pink-600',
      bgColor: 'bg-pink-500/20',
      borderColor: 'border-pink-500/50',
    },
  ];

  return (
    <AdminLayout>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-4xl font-serif text-white mb-2">Dashboard</h1>
          <p className="text-gray-400">Welcome to Chrish Royal Admin Panel</p>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className={`${stat.bgColor} backdrop-blur-xl border ${stat.borderColor} rounded-2xl p-6 transition-all`}
              >
                <div className="flex items-center justify-between mb-4">
                  <div className={`w-12 h-12 bg-gradient-to-br ${stat.color} rounded-xl flex items-center justify-center shadow-lg`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                </div>
                <h3 className="text-3xl font-bold text-white mb-1">{stat.value}</h3>
                <p className="text-gray-400 text-sm">{stat.label}</p>
              </motion.div>
            );
          })}
        </div>

        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-black/40 backdrop-blur-xl border border-teal-500/30 rounded-2xl p-6 mb-8"
        >
          <h2 className="text-2xl font-serif text-white mb-4">Quick Actions</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <motion.a
              href="/admincr123/products"
              whileHover={{ scale: 1.02 }}
              className="flex items-center gap-4 p-4 bg-teal-500/20 border border-teal-500/50 rounded-xl hover:bg-teal-500/30 transition-all group"
            >
              <div className="w-12 h-12 bg-gradient-to-br from-teal-500 to-teal-600 rounded-lg flex items-center justify-center">
                <Package className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-white font-medium group-hover:text-teal-400 transition-colors">
                  Manage Products
                </h3>
                <p className="text-sm text-gray-400">Add, edit or remove products</p>
              </div>
            </motion.a>

            <motion.a
              href="/admincr123/blogs"
              whileHover={{ scale: 1.02 }}
              className="flex items-center gap-4 p-4 bg-purple-500/20 border border-purple-500/50 rounded-xl hover:bg-purple-500/30 transition-all group"
            >
              <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-purple-600 rounded-lg flex items-center justify-center">
                <FileText className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-white font-medium group-hover:text-purple-400 transition-colors">
                  Manage Blog Posts
                </h3>
                <p className="text-sm text-gray-400">Create and manage blog content</p>
              </div>
            </motion.a>
          </div>
        </motion.div>

        {/* Recent Activity */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-black/40 backdrop-blur-xl border border-teal-500/30 rounded-2xl p-6"
        >
          <h2 className="text-2xl font-serif text-white mb-4">System Information</h2>
          <div className="space-y-3">
            <div className="flex justify-between items-center py-3 border-b border-gray-700">
              <span className="text-gray-400">Total Categories</span>
              <span className="text-white font-medium">Gems & Jewelry</span>
            </div>
            <div className="flex justify-between items-center py-3 border-b border-gray-700">
              <span className="text-gray-400">Product Types</span>
              <span className="text-white font-medium">Men's & Women's Collections</span>
            </div>
            <div className="flex justify-between items-center py-3">
              <span className="text-gray-400">Last Updated</span>
              <span className="text-white font-medium">{new Date().toLocaleDateString()}</span>
            </div>
          </div>
        </motion.div>
      </div>
    </AdminLayout>
  );
}
