import { motion } from 'motion/react';
import { useParams, useNavigate } from 'react-router-dom';
import { Gem, Sparkles, Filter, SlidersHorizontal, Search, X } from 'lucide-react';
import { ProductCard } from '@/app/components/ProductCard';
import { PageSlider } from '@/app/components/PageSlider';
import { useState } from 'react';
import { useProducts } from '@/app/hooks/useProducts';

export function CollectionPage() {
  const { type } = useParams<{ type: 'gems' | 'jewelry' | 'all' }>();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedGender, setSelectedGender] = useState<'all' | 'men' | 'women'>('all');
  const { allProducts, gemsProducts, jewelryProducts } = useProducts();

  // Determine which products to show based on type
  let products = type === 'gems' ? gemsProducts : type === 'jewelry' ? jewelryProducts : allProducts;
  const isGems = type === 'gems';
  const isJewelry = type === 'jewelry';
  const isAll = !type || type === 'all';

  // Video slides for collection page
  const collectionSlides = [
    {
      id: 1,
      title: isGems ? 'Premium Gemstones' : isJewelry ? 'Luxury Jewelry' : 'All Collections',
      subtitle: isGems ? 'Rare & Precious' : isJewelry ? 'Handcrafted Excellence' : 'Complete Collection',
      description: isGems 
        ? 'Discover our curated selection of rare and precious gemstones from around the world'
        : isJewelry 
        ? 'Handcrafted jewelry pieces that celebrate life\'s most precious moments'
        : 'Explore our complete collection of premium gemstones and luxury jewelry',
      video: 'https://res.cloudinary.com/dyp247eoh/video/upload/v1772428322/6263491-uhd_3840_2160_25fps_kqt3t8.mp4',
    },
  ];

  // Main collection categories
  const mainCategories = [
    { value: 'all', label: 'All' },
    { value: 'gems', label: 'Gems' },
    { value: 'jewelry', label: 'Jewelry' }
  ];

  // Gender subcategories for jewelry
  const genderCategories = [
    { value: 'all', label: 'All' },
    { value: 'men', label: 'Men' },
    { value: 'women', label: 'Women' }
  ];

  // Filter products by search query and gender
  let filteredProducts = products;
  
  // Filter by gender if jewelry is selected
  if (isJewelry && selectedGender !== 'all') {
    filteredProducts = filteredProducts.filter(p => 
      p.gender === selectedGender || p.gender === 'unisex'
    );
  }
  
  // Filter by search query
  if (searchQuery.trim()) {
    filteredProducts = filteredProducts.filter(p => 
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.category.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }

  const clearSearch = () => {
    setSearchQuery('');
  };

  return (
    <div className="min-h-screen">
      {/* Video Slider Section */}
      <PageSlider slides={collectionSlides} height="h-screen" />

      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-teal-900/20 to-transparent" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-4xl mx-auto"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.5 }}
              className="inline-block mb-6"
            >
              {isGems ? (
                <Gem className="w-16 h-16 text-teal-400 mx-auto" />
              ) : isJewelry ? (
                <Sparkles className="w-16 h-16 text-teal-400 mx-auto" />
              ) : (
                <div className="flex items-center justify-center gap-4">
                  <Gem className="w-16 h-16 text-teal-400" />
                  <Sparkles className="w-16 h-16 text-teal-400" />
                </div>
              )}
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-5xl md:text-7xl font-serif text-white mb-6"
            >
              {isGems ? 'Premium Gemstones' : isJewelry ? 'Luxury Jewelry' : 'All Collections'}
            </motion.h1>
            
            <div className="w-32 h-1 bg-gradient-to-r from-transparent via-teal-400 to-transparent mx-auto mb-8" />
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-xl text-teal-200 leading-relaxed"
            >
              {isGems 
                ? 'Discover our curated selection of rare and precious gemstones from around the world'
                : isJewelry 
                ? 'Handcrafted jewelry pieces that celebrate life\'s most precious moments'
                : 'Explore our complete collection of premium gemstones and luxury jewelry'}
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Search Bar */}
      <section className="pb-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-2xl mx-auto"
          >
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-teal-400" />
              <input
                type="text"
                placeholder="Search by name, category, or description..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-12 py-4 bg-black/60 border border-teal-500/30 rounded-full text-white placeholder-gray-400 focus:outline-none focus:border-teal-400 transition-colors"
              />
              {searchQuery && (
                <button
                  onClick={clearSearch}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-teal-400 hover:text-teal-300 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              )}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Filters Section */}
      <section className="py-6 sticky top-20 z-10 bg-black/95 backdrop-blur-md border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col lg:flex-row gap-6 items-start lg:items-center justify-between"
          >
            {/* Main Category Filter - Only All, Gems, Jewelry */}
            <div className="flex items-center gap-4 flex-1">
              <div className="flex items-center gap-2 min-w-fit">
                <Filter className="w-4 h-4 text-teal-400" />
                <span className="text-white/60 text-sm font-medium uppercase tracking-wider">Categories</span>
              </div>
              <div className="flex gap-3 flex-wrap">
                {mainCategories.map((category) => (
                  <motion.button
                    key={category.value}
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => navigate(`/collections/${category.value}`)}
                    className={`px-8 py-3 rounded-lg text-sm font-medium uppercase tracking-wide transition-all duration-300 border ${ 
                      (type === category.value) || (!type && category.value === 'all')
                        ? 'bg-teal-500 text-black border-teal-500 shadow-lg shadow-teal-500/30'
                        : 'bg-white/5 text-white/70 border-white/10 hover:bg-white/10 hover:border-white/20 hover:text-white'
                    }`}
                  >
                    {category.label}
                  </motion.button>
                ))}
              </div>
            </div>

            {/* Gender Filter - Only for Jewelry */}
            {isJewelry && (
              <div className="flex items-center gap-4 flex-1">
                <div className="flex items-center gap-2 min-w-fit">
                  <Filter className="w-4 h-4 text-teal-400" />
                  <span className="text-white/60 text-sm font-medium uppercase tracking-wider">Gender</span>
                </div>
                <div className="flex gap-3 flex-wrap">
                  {genderCategories.map((category) => (
                    <motion.button
                      key={category.value}
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.97 }}
                      onClick={() => setSelectedGender(category.value as 'all' | 'men' | 'women')}
                      className={`px-8 py-3 rounded-lg text-sm font-medium uppercase tracking-wide transition-all duration-300 border ${ 
                        selectedGender === category.value
                          ? 'bg-teal-500 text-black border-teal-500 shadow-lg shadow-teal-500/30'
                          : 'bg-white/5 text-white/70 border-white/10 hover:bg-white/10 hover:border-white/20 hover:text-white'
                      }`}
                    >
                      {category.label}
                    </motion.button>
                  ))}
                </div>
              </div>
            )}

            {/* Results Count */}
            <div className="lg:min-w-fit">
              <p className="text-white/50 text-sm">
                <span className="font-semibold text-teal-400">{filteredProducts.length}</span> {filteredProducts.length === 1 ? 'item' : 'items'}
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
              {filteredProducts.map((product, index) => (
                <ProductCard key={product.id} {...product} index={index} />
              ))}
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center py-20"
            >
              <p className="text-teal-200 text-lg mb-2">No products found</p>
              <p className="text-teal-300/60 text-sm">Try adjusting your search or filters</p>
            </motion.div>
          )}
        </div>
      </section>

      {/* Info Section */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-teal-900/10 to-transparent" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-teal-600 to-teal-500 rounded-3xl p-12 md:p-16 text-center relative overflow-hidden"
          >
            <div className="absolute inset-0 opacity-10">
              <div className="absolute inset-0" style={{ 
                backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)',
                backgroundSize: '30px 30px'
              }} />
            </div>

            <div className="relative z-10">
              <h2 className="text-3xl md:text-4xl font-serif text-white mb-4">
                Can't Find What You're Looking For?
              </h2>
              <p className="text-teal-50 text-lg mb-8 max-w-2xl mx-auto">
                Our experts can help you create a custom piece or find exactly what you need
              </p>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-10 py-4 bg-white text-teal-600 font-medium rounded-full hover:bg-teal-50 transition-all duration-300 shadow-lg"
              >
                Contact Our Experts
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}