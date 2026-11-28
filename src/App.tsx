import React, { useState } from 'react';
import { PageType, Product, QuoteItem, RFQFormData } from './types';
import { PRODUCTS } from './data/products';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { ProductModal } from './components/ProductModal';
import { QuoteCartDrawer } from './components/QuoteCartDrawer';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ProductPage } from './pages/ProductPage';
import { ContactPage } from './pages/ContactPage';
import { AnimatePresence, motion } from 'motion/react';
import { Check, Phone, ArrowUp } from 'lucide-react';

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageType>('home');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [quoteItems, setQuoteItems] = useState<QuoteItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [contactSubject, setContactSubject] = useState<string>('');

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 2800);
  };

  const handleNavigate = (page: PageType) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleFilterCategory = (categoryId: string) => {
    setSelectedCategory(categoryId);
  };

  const handleAddToQuote = (product: Product, quantity: number = 1) => {
    setQuoteItems((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prev, { product, quantity }];
    });
    showToast(`Added ${product.name} to RFQ list`);
  };

  const handleUpdateQuantity = (productId: string, quantity: number) => {
    setQuoteItems((prev) =>
      prev.map((item) =>
        item.product.id === productId ? { ...item, quantity } : item
      )
    );
  };

  const handleRemoveFromQuote = (productId: string) => {
    setQuoteItems((prev) => prev.filter((item) => item.product.id !== productId));
    showToast('Removed item from RFQ list');
  };

  const handleClearCart = () => {
    setQuoteItems([]);
  };

  const handleQuickQuoteRequest = (product: Product) => {
    setContactSubject(`${product.name} (Model: ${product.modelNumber})`);
    handleNavigate('contact');
  };

  const handleOpenContactRFQ = () => {
    setContactSubject('General Product Requirement / Tender Inquiry');
    handleNavigate('contact');
  };

  const handleInquirySubmit = (data: RFQFormData) => {
    showToast(`Inquiry dispatched for ${data.fullName}`);
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-950 text-slate-100 selection:bg-red-600 selection:text-white">
      {/* Top Navbar adhering to Top Bar Contract */}
      <Navbar
        currentPage={currentPage}
        onNavigate={handleNavigate}
        cartCount={quoteItems.reduce((acc, curr) => acc + curr.quantity, 0)}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenContactRFQ={handleOpenContactRFQ}
      />

      {/* Main Page Routing */}
      <main className="flex-1">
        {currentPage === 'home' && (
          <HomePage
            onNavigate={handleNavigate}
            onFilterCategory={(cat) => {
              setSelectedCategory(cat);
              handleNavigate('products');
            }}
            onSelectProduct={(p) => setSelectedProduct(p)}
            onAddToQuote={(p) => handleAddToQuote(p, 1)}
            quoteItemIds={quoteItems.map((i) => i.product.id)}
          />
        )}

        {currentPage === 'about' && (
          <AboutPage onNavigate={handleNavigate} />
        )}

        {currentPage === 'products' && (
          <ProductPage
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
            onSelectProduct={(p) => setSelectedProduct(p)}
            onAddToQuote={(p) => handleAddToQuote(p, 1)}
            quoteItemIds={quoteItems.map((i) => i.product.id)}
          />
        )}

        {currentPage === 'contact' && (
          <ContactPage initialSubject={contactSubject} />
        )}
      </main>

      {/* Footer */}
      <Footer
        onNavigate={handleNavigate}
        onFilterCategory={(cat) => {
          setSelectedCategory(cat);
          handleNavigate('products');
        }}
      />

      {/* Product Detail Modal */}
      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToQuote={(prod, qty) => handleAddToQuote(prod, qty)}
        onQuickQuoteRequest={handleQuickQuoteRequest}
      />

      {/* Quote Cart Drawer */}
      <QuoteCartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={quoteItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveFromQuote}
        onClearCart={handleClearCart}
        onSubmitInquiry={handleInquirySubmit}
      />

      {/* Toast Feedback Notification */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 px-4 py-3 rounded-xl bg-slate-900 border border-slate-700 text-white text-xs font-semibold shadow-2xl shadow-black"
          >
            <div className="p-1 rounded-full bg-emerald-950 text-emerald-400 border border-emerald-800">
              <Check className="w-3.5 h-3.5" />
            </div>
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
