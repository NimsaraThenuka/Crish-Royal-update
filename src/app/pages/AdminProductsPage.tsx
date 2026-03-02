import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Plus, Edit, Trash2, Search, X } from 'lucide-react';
import { AdminLayout } from '@/app/components/AdminLayout';
import { Product, allProducts } from '@/app/data/products';

export function AdminProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState<'all' | 'gem' | 'jewelry'>('all');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [formData, setFormData] = useState<Partial<Product>>({
    name: '',
    price: '',
    image: '',
    category: '',
    type: 'jewelry',
    gender: 'women',
    description: '',
    details: {
      material: '',
      gemstone: '',
      weight: '',
      size: '',
      origin: '',
    },
    features: [''],
  });

  useEffect(() => {
    const savedProducts = localStorage.getItem('products');
    if (savedProducts) {
      setProducts(JSON.parse(savedProducts));
    } else {
      setProducts(allProducts);
      localStorage.setItem('products', JSON.stringify(allProducts));
    }
  }, []);

  const saveProducts = (updatedProducts: Product[]) => {
    setProducts(updatedProducts);
    localStorage.setItem('products', JSON.stringify(updatedProducts));
  };

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this product?')) {
      const updated = products.filter((p) => p.id !== id);
      saveProducts(updated);
    }
  };

  const handleEdit = (product: Product) => {
    setEditingProduct(product);
    setFormData(product);
    setIsModalOpen(true);
  };

  const handleAdd = () => {
    setEditingProduct(null);
    setFormData({
      name: '',
      price: '',
      image: '',
      category: '',
      type: 'jewelry',
      gender: 'women',
      description: '',
      details: {
        material: '',
        gemstone: '',
        weight: '',
        size: '',
        origin: '',
      },
      features: [''],
    });
    setIsModalOpen(true);
  };

  const handleSubmit = (e: React.SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();
    
    if (editingProduct) {
      const updated = products.map((p) =>
        p.id === editingProduct.id ? { ...formData, id: editingProduct.id } as Product : p
      );
      saveProducts(updated);
    } else {
      const newProduct: Product = {
        ...formData,
        id: `product-${Date.now()}`,
      } as Product;
      saveProducts([...products, newProduct]);
    }
    
    setIsModalOpen(false);
  };

  const handleFeatureChange = (index: number, value: string) => {
    const newFeatures = [...(formData.features || [''])];
    newFeatures[index] = value;
    setFormData({ ...formData, features: newFeatures });
  };

  const addFeature = () => {
    setFormData({ ...formData, features: [...(formData.features || ['']), ''] });
  };

  const removeFeature = (index: number) => {
    const newFeatures = (formData.features || ['']).filter((_, i) => i !== index);
    setFormData({ ...formData, features: newFeatures });
  };

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = filterType === 'all' || product.type === filterType;
    return matchesSearch && matchesType;
  });

  return (
    <AdminLayout>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl font-serif text-white mb-2">Products Management</h1>
            <p className="text-gray-400">Manage your gems and jewelry collection</p>
          </div>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleAdd}
            className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-teal-500 to-teal-600 text-white rounded-xl hover:shadow-lg hover:shadow-teal-500/50 transition-all"
          >
            <Plus className="w-5 h-5" />
            Add Product
          </motion.button>
        </div>

        {/* Filters */}
        <div className="bg-black/40 backdrop-blur-xl border border-teal-500/30 rounded-2xl p-6 mb-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search products..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-3 bg-black/50 border border-gray-700 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-500/50"
              />
            </div>
            <div className="flex gap-2">
              {['all', 'gem', 'jewelry'].map((type) => (
                <button
                  key={type}
                  onClick={() => setFilterType(type as any)}
                  className={`px-6 py-3 rounded-xl font-medium transition-all ${
                    filterType === type
                      ? 'bg-teal-500 text-white'
                      : 'bg-black/50 text-gray-400 hover:bg-white/5'
                  }`}
                >
                  {type.charAt(0).toUpperCase() + type.slice(1)}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className="bg-black/40 backdrop-blur-xl border border-teal-500/30 rounded-2xl overflow-hidden group"
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
              <div className="p-6">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h3 className="text-white font-medium mb-1">{product.name}</h3>
                    <p className="text-teal-400 font-semibold">{product.price}</p>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs ${
                    product.type === 'gem'
                      ? 'bg-blue-500/20 text-blue-400'
                      : 'bg-purple-500/20 text-purple-400'
                  }`}>
                    {product.type}
                  </span>
                </div>
                <p className="text-gray-400 text-sm mb-4 line-clamp-2">{product.description}</p>
                <div className="flex gap-2">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => handleEdit(product)}
                    className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-teal-500/20 text-teal-400 rounded-lg hover:bg-teal-500/30 transition-all border border-teal-500/50"
                  >
                    <Edit className="w-4 h-4" />
                    Edit
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => handleDelete(product.id)}
                    className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-red-500/20 text-red-400 rounded-lg hover:bg-red-500/30 transition-all border border-red-500/50"
                  >
                    <Trash2 className="w-4 h-4" />
                    Delete
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-20">
            <p className="text-gray-400 text-lg">No products found</p>
          </div>
        )}
      </div>

      {/* Add/Edit Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-gray-900 border border-teal-500/30 rounded-2xl w-full max-w-3xl my-8"
          >
            <div className="p-6 border-b border-teal-500/30 flex items-center justify-between">
              <h2 className="text-2xl font-serif text-white">
                {editingProduct ? 'Edit Product' : 'Add New Product'}
              </h2>
              <button
                onClick={() => setIsModalOpen(false)}
                className="text-gray-400 hover:text-white transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-4 max-h-[70vh] overflow-y-auto">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="product-name" className="block text-sm font-medium text-gray-300 mb-2">Product Name *</label>
                  <input
                    id="product-name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 bg-black/50 border border-gray-700 rounded-xl text-white focus:outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-500/50"
                  />
                </div>

                <div>
                  <label htmlFor="product-price" className="block text-sm font-medium text-gray-300 mb-2">Price *</label>
                  <input
                    id="product-price"
                    type="text"
                    required
                    value={formData.price}
                    onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                    className="w-full px-4 py-3 bg-black/50 border border-gray-700 rounded-xl text-white focus:outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-500/50"
                  />
                </div>

                <div>
                  <label htmlFor="product-category" className="block text-sm font-medium text-gray-300 mb-2">Category *</label>
                  <input
                    id="product-category"
                    type="text"
                    required
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="w-full px-4 py-3 bg-black/50 border border-gray-700 rounded-xl text-white focus:outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-500/50"
                  />
                </div>

                <div>
                  <label htmlFor="product-type" className="block text-sm font-medium text-gray-300 mb-2">Type *</label>
                  <select
                    id="product-type"
                    required
                    value={formData.type}
                    onChange={(e) => setFormData({ ...formData, type: e.target.value as 'gem' | 'jewelry' })}
                    className="w-full px-4 py-3 bg-black/50 border border-gray-700 rounded-xl text-white focus:outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-500/50"
                  >
                    <option value="gem">Gem</option>
                    <option value="jewelry">Jewelry</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="product-gender" className="block text-sm font-medium text-gray-300 mb-2">Gender</label>
                  <select
                    id="product-gender"
                    value={formData.gender}
                    onChange={(e) => setFormData({ ...formData, gender: e.target.value as 'men' | 'women' | 'unisex' })}
                    className="w-full px-4 py-3 bg-black/50 border border-gray-700 rounded-xl text-white focus:outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-500/50"
                  >
                    <option value="women">Women</option>
                    <option value="men">Men</option>
                    <option value="unisex">Unisex</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="product-image" className="block text-sm font-medium text-gray-300 mb-2">Image URL *</label>
                  <input
                    id="product-image"
                    type="text"
                    required
                    value={formData.image}
                    onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                    className="w-full px-4 py-3 bg-black/50 border border-gray-700 rounded-xl text-white focus:outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-500/50"
                    placeholder="https://... or figma:asset/..."
                  />
                </div>
              </div>

              <div>
                <label htmlFor="product-description" className="block text-sm font-medium text-gray-300 mb-2">Description *</label>
                <textarea
                  id="product-description"
                  required
                  rows={3}
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full px-4 py-3 bg-black/50 border border-gray-700 rounded-xl text-white focus:outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-500/50"
                />
              </div>

              <div className="border-t border-gray-700 pt-4">
                <h3 className="text-lg font-medium text-white mb-4">Product Details</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="product-material" className="block text-sm font-medium text-gray-300 mb-2">Material</label>
                    <input
                      id="product-material"
                      type="text"
                      value={formData.details?.material || ''}
                      onChange={(e) => setFormData({ ...formData, details: { ...formData.details, material: e.target.value } })}
                      className="w-full px-4 py-3 bg-black/50 border border-gray-700 rounded-xl text-white focus:outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-500/50"
                    />
                  </div>
                  <div>
                    <label htmlFor="product-gemstone" className="block text-sm font-medium text-gray-300 mb-2">Gemstone</label>
                    <input
                      id="product-gemstone"
                      type="text"
                      value={formData.details?.gemstone || ''}
                      onChange={(e) => setFormData({ ...formData, details: { ...formData.details, gemstone: e.target.value } })}
                      className="w-full px-4 py-3 bg-black/50 border border-gray-700 rounded-xl text-white focus:outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-500/50"
                    />
                  </div>
                  <div>
                    <label htmlFor="product-weight" className="block text-sm font-medium text-gray-300 mb-2">Weight</label>
                    <input
                      id="product-weight"
                      type="text"
                      value={formData.details?.weight || ''}
                      onChange={(e) => setFormData({ ...formData, details: { ...formData.details, weight: e.target.value } })}
                      className="w-full px-4 py-3 bg-black/50 border border-gray-700 rounded-xl text-white focus:outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-500/50"
                    />
                  </div>
                  <div>
                    <label htmlFor="product-size" className="block text-sm font-medium text-gray-300 mb-2">Size</label>
                    <input
                      id="product-size"
                      type="text"
                      value={formData.details?.size || ''}
                      onChange={(e) => setFormData({ ...formData, details: { ...formData.details, size: e.target.value } })}
                      className="w-full px-4 py-3 bg-black/50 border border-gray-700 rounded-xl text-white focus:outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-500/50"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label htmlFor="product-origin" className="block text-sm font-medium text-gray-300 mb-2">Origin</label>
                    <input
                      id="product-origin"
                      type="text"
                      value={formData.details?.origin || ''}
                      onChange={(e) => setFormData({ ...formData, details: { ...formData.details, origin: e.target.value } })}
                      className="w-full px-4 py-3 bg-black/50 border border-gray-700 rounded-xl text-white focus:outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-500/50"
                    />
                  </div>
                </div>
              </div>

              <div className="border-t border-gray-700 pt-4">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-medium text-white">Features</h3>
                  <button
                    type="button"
                    onClick={addFeature}
                    className="text-teal-400 hover:text-teal-300 text-sm flex items-center gap-1"
                  >
                    <Plus className="w-4 h-4" />
                    Add Feature
                  </button>
                </div>
                <div className="space-y-2">
                  {(formData.features || ['']).map((feature, index) => (
                    <div key={`features-input-${editingProduct?.id || 'new'}-${index}`} className="flex gap-2">
                      <input
                        type="text"
                        value={feature}
                        onChange={(e) => handleFeatureChange(index, e.target.value)}
                        className="flex-1 px-4 py-3 bg-black/50 border border-gray-700 rounded-xl text-white focus:outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-500/50"
                        placeholder="Enter feature"
                      />
                      {(formData.features?.length || 0) > 1 && (
                        <button
                          type="button"
                          onClick={() => removeFeature(index)}
                          className="px-3 py-3 bg-red-500/20 text-red-400 rounded-xl hover:bg-red-500/30 transition-all"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex gap-4 pt-4">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="flex-1 px-6 py-3 bg-gray-700 text-white rounded-xl hover:bg-gray-600 transition-all"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 px-6 py-3 bg-gradient-to-r from-teal-500 to-teal-600 text-white rounded-xl hover:shadow-lg hover:shadow-teal-500/50 transition-all"
                >
                  {editingProduct ? 'Update Product' : 'Add Product'}
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </AdminLayout>
  );
}
