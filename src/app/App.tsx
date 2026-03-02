import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Header } from '@/app/components/Header';
import { Footer } from '@/app/components/Footer';
import { ScrollToTop } from '@/app/components/ScrollToTop';
import { BackToTop } from '@/app/components/BackToTop';
import { HomePage } from '@/app/pages/HomePage';
import { AboutPage } from '@/app/pages/AboutPage';
import { ContactPage } from '@/app/pages/ContactPage';
import { ProductDetailPage } from '@/app/pages/ProductDetailPage';
import { CollectionPage } from '@/app/pages/CollectionPage';
import { BrandStoryPage } from '@/app/pages/BrandStoryPage';
import { JournalPage } from '@/app/pages/JournalPage';
import { BlogDetailPage } from '@/app/pages/BlogDetailPage';
import { AdminProvider } from '@/app/contexts/AdminContext';
import { AdminLoginPage } from '@/app/pages/AdminLoginPage';
import { AdminDashboardPage } from '@/app/pages/AdminDashboardPage';
import { AdminProductsPage } from '@/app/pages/AdminProductsPage';
import { AdminBlogsPage } from '@/app/pages/AdminBlogsPage';
import { ProtectedRoute } from '@/app/components/ProtectedRoute';

export default function App() {
  return (
    <AdminProvider>
      <BrowserRouter>
        <ScrollToTop />
        
        <Routes>
          {/* Admin Routes */}
          <Route path="/admincr123" element={<AdminLoginPage />} />
          <Route
            path="/admincr123/dashboard"
            element={
              <ProtectedRoute>
                <AdminDashboardPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admincr123/products"
            element={
              <ProtectedRoute>
                <AdminProductsPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admincr123/blogs"
            element={
              <ProtectedRoute>
                <AdminBlogsPage />
              </ProtectedRoute>
            }
          />

          {/* Public Routes */}
          <Route
            path="*"
            element={
              <div className="min-h-screen bg-gradient-to-b from-black via-gray-900 to-black">
                <Header />
                <Routes>
                  <Route path="/" element={<HomePage />} />
                  <Route path="/about" element={<AboutPage />} />
                  <Route path="/brand-story" element={<BrandStoryPage />} />
                  <Route path="/journal" element={<JournalPage />} />
                  <Route path="/journal/:id" element={<BlogDetailPage />} />
                  <Route path="/contact" element={<ContactPage />} />
                  <Route path="/product/:id" element={<ProductDetailPage />} />
                  <Route path="/collections/:type" element={<CollectionPage />} />
                </Routes>
                <Footer />
                <BackToTop />
              </div>
            }
          />
        </Routes>
      </BrowserRouter>
    </AdminProvider>
  );
}