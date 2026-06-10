import React, { useState, useEffect, useMemo } from 'react';
import { 
  ShoppingBag, Heart, Search, User, Menu, X, ChevronRight, ChevronLeft, 
  Star, Plus, Minus, ArrowRight, Check, MapPin, CreditCard, Package, Info
} from 'lucide-react';

// --- THEME & CONFIGURATION ---
const THEME = {
  colors: {
    wine: '#550B18',
    cream: '#F2E5C5',
    sand: '#F2DAA3',
    tan: '#BE9678',
    ivory: '#FCF7EC',
    textWine: '#3D0912',
    brown: '#76524A',
    whiteWarm: '#FFFDF8',
  }
};

// --- MOCK DATA ---
const CATEGORIES = ['Macacões', 'Conjuntos', 'Tops', 'Shorts', 'Leggings', 'Acessórios'];

const PRODUCTS = [
  { id: 1, name: 'Macacão Flux Essential', price: 289.90, category: 'Macacões', rating: 4.9, isNew: true, isBestseller: true, image: 'https://firebasestorage.googleapis.com/v0/b/base-arquivos.firebasestorage.app/o/fit%2F273f2830cbb769b2394a7183b3acc8f3.jpg?alt=media&token=8357476c-2864-4deb-ab86-3ad901e8740f', colors: ['#550B18', '#000000'], sizes: ['P', 'M', 'G'] },
  { id: 2, name: 'Macacão Sculpt Vinho', price: 319.90, category: 'Macacões', rating: 4.8, isNew: false, isBestseller: false, image: 'https://firebasestorage.googleapis.com/v0/b/base-arquivos.firebasestorage.app/o/fit%2F3779db350d8c6645a5bf2d3312aaf75c.jpg?alt=media&token=3a28afce-10a0-4be3-b65d-da6c8bd0ee5f', colors: ['#550B18'], sizes: ['PP', 'P', 'M', 'G'] },
  { id: 3, name: 'Macacão Aura Preto', price: 299.90, category: 'Macacões', rating: 4.7, isNew: false, isBestseller: true, image: 'https://firebasestorage.googleapis.com/v0/b/base-arquivos.firebasestorage.app/o/fit%2F492eea1264e1299e88a73f42f76506fc.jpg?alt=media&token=73ff0c3b-d177-4542-8467-ce8a26953ba5', colors: ['#000000', '#F2E5C5'], sizes: ['P', 'M'] },
  { id: 4, name: 'Conjunto Flow Areia', price: 259.90, category: 'Conjuntos', rating: 4.9, isNew: true, isBestseller: false, image: 'https://firebasestorage.googleapis.com/v0/b/base-arquivos.firebasestorage.app/o/fit%2Fb29a670e94fa25f5d16d52f10c70745e.jpg?alt=media&token=a611a354-23ea-41f6-93be-780a8aaa9efb', colors: ['#F2E5C5'], sizes: ['P', 'M', 'G', 'GG'] },
  { id: 5, name: 'Conjunto Pulse Bordô', price: 279.90, category: 'Conjuntos', rating: 5.0, isNew: false, isBestseller: true, image: 'https://firebasestorage.googleapis.com/v0/b/base-arquivos.firebasestorage.app/o/fit%2Fb76f6d25dd4b66f311fcb45c3a4b019e.jpg?alt=media&token=eb5c3d27-0144-431f-992d-0f644b2d1545', colors: ['#550B18'], sizes: ['PP', 'P', 'M'] },
  { id: 6, name: 'Conjunto Serena Creme', price: 249.90, category: 'Conjuntos', rating: 4.6, isNew: false, isBestseller: false, image: 'https://firebasestorage.googleapis.com/v0/b/base-arquivos.firebasestorage.app/o/fit%2Fbdb087f7a8d7196de7b80ac7f035c568.jpg?alt=media&token=723a4883-9084-43c3-9a1c-b500d60d7ed6', colors: ['#FFFDF8', '#F2DAA3'], sizes: ['P', 'M', 'G'] },
  { id: 7, name: 'Top Motion Vinho', price: 119.90, category: 'Tops', rating: 4.8, isNew: true, isBestseller: false, image: 'https://firebasestorage.googleapis.com/v0/b/base-arquivos.firebasestorage.app/o/fit%2Fc28d7d9298809077c6ca9e5df6c5af8c.jpg?alt=media&token=ddbfe5d1-6695-40ea-9784-780605ed6309', colors: ['#550B18', '#000000'], sizes: ['P', 'M', 'G'] },
  { id: 8, name: 'Top Equilíbrio Preto', price: 109.90, category: 'Tops', rating: 4.5, isNew: false, isBestseller: true, image: 'https://firebasestorage.googleapis.com/v0/b/base-arquivos.firebasestorage.app/o/fit%2Feee692233ab095cbd11427b7888c9132.jpg?alt=media&token=7c2a8e86-f1aa-48fc-8715-ec1bf7f5fbf7', colors: ['#000000'], sizes: ['PP', 'P', 'M', 'G', 'GG'] },
  { id: 9, name: 'Top Aura Areia', price: 129.90, category: 'Tops', rating: 4.7, isNew: false, isBestseller: false, image: 'https://firebasestorage.googleapis.com/v0/b/base-arquivos.firebasestorage.app/o/fit%2Ff134a850b486e136212b179620e3a284.jpg?alt=media&token=bd847192-f1f3-4641-aaf7-02a388053b91', colors: ['#F2DAA3', '#FFFDF8'], sizes: ['P', 'M'] },
  { id: 10, name: 'Short Move Vinho', price: 139.90, category: 'Shorts', rating: 4.9, isNew: true, isBestseller: true, image: 'https://firebasestorage.googleapis.com/v0/b/base-arquivos.firebasestorage.app/o/fit%2F273f2830cbb769b2394a7183b3acc8f3.jpg?alt=media&token=8357476c-2864-4deb-ab86-3ad901e8740f', colors: ['#550B18'], sizes: ['P', 'M', 'G'] },
  { id: 11, name: 'Short Sculpt Preto', price: 149.90, category: 'Shorts', rating: 4.6, isNew: false, isBestseller: false, image: 'https://firebasestorage.googleapis.com/v0/b/base-arquivos.firebasestorage.app/o/fit%2F3779db350d8c6645a5bf2d3312aaf75c.jpg?alt=media&token=3a28afce-10a0-4be3-b65d-da6c8bd0ee5f', colors: ['#000000'], sizes: ['PP', 'P', 'M', 'G'] },
  { id: 12, name: 'Short Flow Creme', price: 129.90, category: 'Shorts', rating: 4.8, isNew: false, isBestseller: false, image: 'https://firebasestorage.googleapis.com/v0/b/base-arquivos.firebasestorage.app/o/fit%2F492eea1264e1299e88a73f42f76506fc.jpg?alt=media&token=73ff0c3b-d177-4542-8467-ce8a26953ba5', colors: ['#FFFDF8'], sizes: ['P', 'M'] },
  { id: 13, name: 'Legging Movimento Bordô', price: 189.90, category: 'Leggings', rating: 5.0, isNew: true, isBestseller: true, image: 'https://firebasestorage.googleapis.com/v0/b/base-arquivos.firebasestorage.app/o/fit%2Fb29a670e94fa25f5d16d52f10c70745e.jpg?alt=media&token=a611a354-23ea-41f6-93be-780a8aaa9efb', colors: ['#550B18', '#000000'], sizes: ['P', 'M', 'G', 'GG'] },
  { id: 14, name: 'Legging Sculpt Preta', price: 199.90, category: 'Leggings', rating: 4.9, isNew: false, isBestseller: true, image: 'https://firebasestorage.googleapis.com/v0/b/base-arquivos.firebasestorage.app/o/fit%2Fb76f6d25dd4b66f311fcb45c3a4b019e.jpg?alt=media&token=eb5c3d27-0144-431f-992d-0f644b2d1545', colors: ['#000000'], sizes: ['PP', 'P', 'M', 'G'] },
  { id: 15, name: 'Legging Essencial Areia', price: 179.90, category: 'Leggings', rating: 4.7, isNew: false, isBestseller: false, image: 'https://firebasestorage.googleapis.com/v0/b/base-arquivos.firebasestorage.app/o/fit%2Fbdb087f7a8d7196de7b80ac7f035c568.jpg?alt=media&token=723a4883-9084-43c3-9a1c-b500d60d7ed6', colors: ['#F2DAA3', '#76524A'], sizes: ['P', 'M', 'G'] },
  { id: 16, name: 'Bolsa Training Bordô', price: 229.90, category: 'Acessórios', rating: 4.8, isNew: true, isBestseller: false, image: 'https://images.unsplash.com/photo-1548863227-3af567fc3b27?auto=format&fit=crop&q=80&w=800', colors: ['#550B18'], sizes: ['Único'] },
  { id: 17, name: 'Meia Flucz Essential', price: 49.90, category: 'Acessórios', rating: 4.6, isNew: false, isBestseller: true, image: 'https://images.unsplash.com/photo-1582966772680-860e372bb558?auto=format&fit=crop&q=80&w=800', colors: ['#FFFDF8', '#000000'], sizes: ['P', 'M'] },
  { id: 18, name: 'Garrafa Flucz Move', price: 89.90, category: 'Acessórios', rating: 4.9, isNew: false, isBestseller: false, image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&q=80&w=800', colors: ['#F2E5C5', '#550B18'], sizes: ['Único'] },
];

const REVIEWS = [
  { name: 'Carolina M.', text: 'O macacão modela o corpo perfeitamente, não fica transparente e é super confortável para o pilates.', item: 'Macacão Flux Essential', rating: 5 },
  { name: 'Beatriz S.', text: 'As leggings são incríveis! O tecido é macio e acompanha o movimento. Uso tanto na academia quanto para sair.', item: 'Legging Movimento Bordô', rating: 5 },
  { name: 'Mariana T.', text: 'Amei o top! Sustentação na medida certa sem apertar. A cor é exatamente como na foto, linda.', item: 'Top Equilíbrio Preto', rating: 5 },
];

// --- UTILS ---
const formatPrice = (value) => {
  return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value);
};

// --- GLOBAL STYLES INJECTION ---
const globalStyles = `
  @import url('https://fonts.googleapis.com/css2?family=Fredoka:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@300;400;500;600;700&display=swap');

  :root {
    --wine: #550B18;
    --cream: #F2E5C5;
    --sand: #F2DAA3;
    --tan: #BE9678;
    --ivory: #FCF7EC;
    --text-wine: #3D0912;
  }

  body {
    background-color: var(--ivory);
    color: var(--text-wine);
    font-family: 'Plus Jakarta Sans', sans-serif;
    -webkit-font-smoothing: antialiased;
    overflow-x: hidden;
  }

  h1, h2, h3, .font-display {
    font-family: 'Fredoka', sans-serif;
    letter-spacing: -0.02em;
  }

  /* Liquid Glass Utilities */
  .glass-light {
    background: rgba(255, 253, 248, 0.56);
    backdrop-filter: blur(20px) saturate(145%);
    -webkit-backdrop-filter: blur(20px) saturate(145%);
    border: 1px solid rgba(255, 255, 255, 0.55);
    box-shadow: 0 14px 42px rgba(85, 11, 24, 0.05), inset 0 1px 0 rgba(255, 255, 255, 0.75);
  }

  .glass-wine {
    background: rgba(85, 11, 24, 0.72);
    backdrop-filter: blur(20px) saturate(135%);
    -webkit-backdrop-filter: blur(20px) saturate(135%);
    border: 1px solid rgba(242, 229, 197, 0.20);
    box-shadow: 0 16px 44px rgba(61, 9, 18, 0.20), inset 0 1px 0 rgba(255, 255, 255, 0.14);
    color: var(--cream);
  }

  .hide-scrollbar::-webkit-scrollbar {
    display: none;
  }
  .hide-scrollbar {
    -ms-overflow-style: none;
    scrollbar-width: none;
  }

  /* Organic Shapes */
  .shape-blob {
    border-radius: 40% 60% 70% 30% / 40% 50% 60% 50%;
    animation: morph 8s ease-in-out infinite;
  }

  @keyframes morph {
    0%, 100% { border-radius: 40% 60% 70% 30% / 40% 50% 60% 50%; }
    34% { border-radius: 70% 30% 50% 50% / 30% 30% 70% 70%; }
    67% { border-radius: 100% 60% 60% 100% / 100% 100% 60% 60%; }
  }

  .card-hover-fx {
    transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  }
  .card-hover-fx:hover {
    transform: translateY(-8px);
    box-shadow: 0 20px 40px rgba(85, 11, 24, 0.08);
  }
`;

// --- UI COMPONENTS ---

const Button = ({ children, variant = 'primary', className = '', ...props }) => {
  const base = "inline-flex items-center justify-center font-medium rounded-full transition-all duration-300 px-6 py-3";
  const variants = {
    primary: "bg-[#550B18] text-[#F2E5C5] hover:bg-[#3D0912] shadow-lg hover:shadow-xl",
    secondary: "bg-[#F2E5C5] text-[#550B18] hover:bg-[#F2DAA3] shadow-md",
    outline: "border-2 border-[#550B18] text-[#550B18] hover:bg-[#550B18] hover:text-[#F2E5C5]",
    glass: "glass-light text-[#550B18] hover:bg-white/80",
    glassWine: "glass-wine hover:bg-[#550B18]/90"
  };
  return (
    <button className={`${base} ${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
};

const ProductCard = ({ product, onNavigate, onAddToCart, onToggleFav, isFav }) => {
  return (
    <div className="group relative flex flex-col bg-white/40 rounded-[32px] p-4 card-hover-fx border border-white/50">
      {/* Badges */}
      <div className="absolute top-6 left-6 z-10 flex flex-col gap-2">
        {product.isNew && <span className="glass-light px-3 py-1 text-xs font-semibold rounded-full text-[#550B18]">Novo</span>}
        {product.isBestseller && <span className="bg-[#BE9678] text-white px-3 py-1 text-xs font-semibold rounded-full">Mais Vendido</span>}
      </div>

      {/* Fav Button */}
      <button 
        onClick={(e) => { e.stopPropagation(); onToggleFav(product); }}
        className="absolute top-6 right-6 z-10 p-2 glass-light rounded-full text-[#550B18] hover:bg-white transition-colors"
      >
        <Heart className="w-5 h-5" fill={isFav ? '#550B18' : 'none'} color="#550B18" />
      </button>

      {/* Image Area */}
      <div 
        className="relative w-full aspect-[4/5] rounded-[24px] overflow-hidden mb-4 cursor-pointer bg-[#F2E5C5]/30"
        onClick={() => onNavigate('product', product)}
      >
        <img 
          src={product.image} 
          alt={product.name} 
          className="object-cover w-full h-full transform group-hover:scale-105 transition-transform duration-700 ease-out"
          loading="lazy"
        />
        
        {/* Quick Add Overlay */}
        <div className="absolute inset-x-4 bottom-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 translate-y-4 group-hover:translate-y-0 hidden md:block">
          <Button variant="glassLight" className="w-full glass-light text-sm py-3" onClick={(e) => { e.stopPropagation(); onAddToCart(product); }}>
            Adicionar à Sacola
          </Button>
        </div>
      </div>

      {/* Details Area */}
      <div className="flex flex-col flex-1" onClick={() => onNavigate('product', product)}>
        <p className="text-sm text-[#76524A] font-medium mb-1">{product.category}</p>
        <h3 className="font-display text-lg font-medium text-[#3D0912] leading-tight mb-2 line-clamp-1">{product.name}</h3>
        <div className="mt-auto flex items-center justify-between">
          <p className="font-semibold text-[#550B18]">{formatPrice(product.price)}</p>
          <div className="flex -space-x-1">
            {product.colors.map((c, i) => (
              <div key={i} className="w-5 h-5 rounded-full border-2 border-white shadow-sm" style={{ backgroundColor: c }} />
            ))}
          </div>
        </div>
      </div>

      {/* Mobile Quick Add */}
      <button 
        className="md:hidden mt-4 bg-[#550B18]/10 text-[#550B18] py-2 rounded-full font-medium text-sm hover:bg-[#550B18]/20 transition-colors"
        onClick={(e) => { e.stopPropagation(); onAddToCart(product); }}
      >
        + Adicionar
      </button>
    </div>
  );
};

// --- MAIN APPLICATION COMPONENT ---
export default function App() {
  const [currentView, setCurrentView] = useState('home');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [cart, setCart] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // App initialization
  useEffect(() => {
    const styleSheet = document.createElement("style");
    styleSheet.innerText = globalStyles;
    document.head.appendChild(styleSheet);
    
    // Configura o Ícone/Favicon da App usando a imagem fornecida
    const iconUrl = 'https://firebasestorage.googleapis.com/v0/b/base-arquivos.firebasestorage.app/o/logo%20flucz.png?alt=media&token=3de63979-4f64-438a-8381-f2a3f7b205af';
    
    let linkIcon = document.querySelector("link[rel~='icon']");
    if (!linkIcon) {
      linkIcon = document.createElement('link');
      linkIcon.rel = 'icon';
      document.head.appendChild(linkIcon);
    }
    linkIcon.href = iconUrl;

    let linkApple = document.querySelector("link[rel='apple-touch-icon']");
    if (!linkApple) {
      linkApple = document.createElement('link');
      linkApple.rel = 'apple-touch-icon';
      document.head.appendChild(linkApple);
    }
    linkApple.href = iconUrl;

    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);

    return () => {
      document.head.removeChild(styleSheet);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  // Navigation Helper
  const navigate = (view, payload = null) => {
    setCurrentView(view);
    if (payload) setSelectedProduct(payload);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setIsMenuOpen(false);
    setIsSearchOpen(false);
    setIsCartOpen(false);
  };

  // Cart & Fav Helpers
  const addToCart = (product, size = product.sizes[0], color = product.colors[0], qty = 1) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id && item.size === size && item.color === color);
      if (existing) {
        return prev.map(item => item === existing ? { ...item, quantity: item.quantity + qty } : item);
      }
      return [...prev, { ...product, size, color, quantity: qty }];
    });
    setIsCartOpen(true);
  };

  const removeFromCart = (index) => {
    setCart(prev => prev.filter((_, i) => i !== index));
  };

  const updateCartQty = (index, delta) => {
    setCart(prev => prev.map((item, i) => {
      if (i === index) {
        const newQty = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }));
  };

  const toggleFav = (product) => {
    setFavorites(prev => 
      prev.some(p => p.id === product.id) 
        ? prev.filter(p => p.id !== product.id)
        : [...prev, product]
    );
  };

  const cartTotal = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  // --- LAYOUT COMPONENTS ---

  const Header = () => (
    <>
      <header className={`fixed top-0 left-0 w-full z-40 transition-all duration-500 ${scrolled ? 'py-2' : 'py-4'}`}>
        <div className="container mx-auto px-4 md:px-8">
          <div className={`glass-light rounded-full px-6 py-3 flex items-center justify-between ${scrolled ? 'shadow-lg' : ''}`}>
            
            {/* Esquerda: Mobile Menu Toggle / Desktop Nav */}
            <div className="flex-1 flex items-center justify-start gap-6">
              <button className="md:hidden p-2 text-[#550B18] -ml-2" onClick={() => setIsMenuOpen(true)}>
                <Menu size={24} />
              </button>
              <nav className="hidden md:flex items-center gap-6 font-medium text-sm text-[#550B18]">
                <button onClick={() => navigate('catalog')} className="hover:text-[#BE9678] transition-colors">Novidades</button>
                <button onClick={() => navigate('catalog')} className="hover:text-[#BE9678] transition-colors">Conjuntos</button>
                <button onClick={() => navigate('catalog')} className="hover:text-[#BE9678] transition-colors">Macacões</button>
                <button onClick={() => navigate('catalog')} className="hover:text-[#BE9678] transition-colors">Tops</button>
                <button onClick={() => navigate('catalog')} className="hover:text-[#BE9678] transition-colors">Leggings</button>
              </nav>
            </div>

            {/* Centro: Logo FLUCZ */}
            <div className="flex-shrink-0 cursor-pointer flex justify-center items-center px-4" onClick={() => navigate('home')}>
              <img 
                src="https://firebasestorage.googleapis.com/v0/b/base-arquivos.firebasestorage.app/o/Flucz.png?alt=media&token=9e40cfb0-1d8e-4299-8d52-bd916dc009ee" 
                alt="FLUCZ" 
                className="h-6 md:h-8 object-contain" 
              />
            </div>

            {/* Direita: Icons */}
            <div className="flex-1 flex items-center justify-end gap-2 md:gap-4 text-[#550B18]">
              <button className="hidden md:flex p-2 hover:bg-white/50 rounded-full transition" onClick={() => setIsSearchOpen(true)}>
                <Search size={20} />
              </button>
              <button className="hidden md:flex p-2 hover:bg-white/50 rounded-full transition" onClick={() => navigate('account')}>
                <User size={20} />
              </button>
              <button className="hidden md:flex p-2 hover:bg-white/50 rounded-full transition relative" onClick={() => navigate('favorites')}>
                <Heart size={20} />
                {favorites.length > 0 && (
                  <span className="absolute top-1 right-1 w-2 h-2 bg-[#BE9678] rounded-full"></span>
                )}
              </button>
              <button className="p-2 hover:bg-white/50 rounded-full transition relative -mr-2 md:mr-0" onClick={() => setIsCartOpen(true)}>
                <ShoppingBag size={20} />
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-[#550B18] text-[#F2E5C5] text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full">
                    {cartCount}
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      {isMenuOpen && (
        <div className="fixed inset-0 z-50 flex">
          <div className="absolute inset-0 bg-[#3D0912]/40 backdrop-blur-sm" onClick={() => setIsMenuOpen(false)}></div>
          <div className="relative w-4/5 max-w-sm bg-[#FCF7EC] h-full shadow-2xl flex flex-col">
            <div className="p-6 flex items-center justify-between border-b border-[#F2E5C5]">
              <img 
                src="https://firebasestorage.googleapis.com/v0/b/base-arquivos.firebasestorage.app/o/Flucz.png?alt=media&token=9e40cfb0-1d8e-4299-8d52-bd916dc009ee" 
                alt="FLUCZ" 
                className="h-6 object-contain" 
              />
              <button onClick={() => setIsMenuOpen(false)} className="p-2 text-[#550B18] bg-[#F2E5C5]/50 rounded-full">
                <X size={20} />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto py-6 px-6 flex flex-col gap-6 text-[#550B18] font-medium text-lg">
              {CATEGORIES.map(cat => (
                <button key={cat} className="text-left w-full border-b border-[#F2E5C5] pb-4 flex justify-between" onClick={() => navigate('catalog')}>
                  {cat}
                  <ChevronRight size={20} className="text-[#BE9678]" />
                </button>
              ))}
            </div>
            <div className="p-6 bg-[#F2E5C5]/30">
              <Button className="w-full mb-4" onClick={() => navigate('account')}><User size={18} className="mr-2" /> Minha Conta</Button>
            </div>
          </div>
        </div>
      )}

      {/* Mobile Bottom Nav */}
      <div className="md:hidden fixed bottom-6 left-4 right-4 z-40">
        <div className="glass-wine rounded-[32px] px-6 py-4 flex items-center justify-between">
          <button className="flex flex-col items-center gap-1 opacity-70 hover:opacity-100 transition-opacity" onClick={() => navigate('home')}>
            <Search size={20} />
            <span className="text-[10px] font-medium">Início</span>
          </button>
          <button className="flex flex-col items-center gap-1 opacity-70 hover:opacity-100 transition-opacity" onClick={() => setIsSearchOpen(true)}>
            <Search size={20} />
            <span className="text-[10px] font-medium">Buscar</span>
          </button>
          <button className="flex flex-col items-center gap-1 opacity-70 hover:opacity-100 transition-opacity relative" onClick={() => navigate('favorites')}>
            <Heart size={20} />
            {favorites.length > 0 && <span className="absolute top-0 right-2 w-2 h-2 bg-[#BE9678] rounded-full"></span>}
            <span className="text-[10px] font-medium">Salvos</span>
          </button>
          <button className="flex flex-col items-center gap-1 hover:opacity-100 transition-opacity relative text-[#F2DAA3]" onClick={() => setIsCartOpen(true)}>
            <ShoppingBag size={20} />
            {cartCount > 0 && <span className="absolute -top-2 -right-1 bg-white text-[#550B18] text-[10px] font-bold w-4 h-4 flex items-center justify-center rounded-full">{cartCount}</span>}
            <span className="text-[10px] font-medium">Sacola</span>
          </button>
        </div>
      </div>
    </>
  );

  const Footer = () => (
    <footer className="bg-[#550B18] text-[#F2E5C5] pt-20 pb-24 md:pb-12 rounded-t-[40px] md:rounded-t-[80px] mt-20">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="md:col-span-1">
            <h2 className="font-display font-bold text-3xl mb-4">FLUCZ</h2>
            <p className="text-[#F2DAA3] text-sm leading-relaxed mb-6">
              Movimento que veste você. Peças confortáveis, versáteis e marcantes para acompanhar sua rotina.
            </p>
          </div>
          <div>
            <h4 className="font-display text-lg mb-6 text-[#F2DAA3]">Compre</h4>
            <ul className="space-y-4 text-sm text-white/80">
              <li><button onClick={() => navigate('catalog')} className="hover:text-white transition">Novidades</button></li>
              <li><button onClick={() => navigate('catalog')} className="hover:text-white transition">Conjuntos</button></li>
              <li><button onClick={() => navigate('catalog')} className="hover:text-white transition">Macacões</button></li>
              <li><button onClick={() => navigate('catalog')} className="hover:text-white transition">Acessórios</button></li>
            </ul>
          </div>
          <div>
            <h4 className="font-display text-lg mb-6 text-[#F2DAA3]">Ajuda</h4>
            <ul className="space-y-4 text-sm text-white/80">
              <li><a href="#" className="hover:text-white transition">Entregas</a></li>
              <li><a href="#" className="hover:text-white transition">Trocas e devoluções</a></li>
              <li><a href="#" className="hover:text-white transition">Guia de tamanhos</a></li>
              <li><a href="#" className="hover:text-white transition">Fale conosco</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-display text-lg mb-6 text-[#F2DAA3]">Newsletter</h4>
            <p className="text-sm text-white/80 mb-4">Receba lançamentos e condições especiais.</p>
            <div className="flex bg-[#3D0912] rounded-full p-1 border border-white/10 focus-within:border-[#F2DAA3] transition-colors">
              <input type="email" placeholder="Seu melhor e-mail" className="bg-transparent border-none outline-none text-sm px-4 w-full text-white placeholder:text-white/40" />
              <button className="bg-[#F2E5C5] text-[#550B18] rounded-full p-2 hover:bg-[#F2DAA3] transition"><ArrowRight size={18} /></button>
            </div>
          </div>
        </div>
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between text-xs text-white/60 gap-4">
          <p>© 2026 FLUCZ Fitnesswear. Todos os direitos reservados.</p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-white transition">Instagram</a>
            <a href="#" className="hover:text-white transition">Tiktok</a>
          </div>
        </div>
      </div>
    </footer>
  );

  const CartDrawer = () => (
    <>
      {isCartOpen && <div className="fixed inset-0 bg-[#3D0912]/40 backdrop-blur-sm z-[60]" onClick={() => setIsCartOpen(false)}></div>}
      <div className={`fixed top-0 right-0 h-full w-full md:w-[450px] bg-[#FCF7EC] shadow-2xl z-[70] transform transition-transform duration-500 flex flex-col ${isCartOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        
        <div className="glass-light p-6 flex items-center justify-between sticky top-0 z-10 border-b border-[#F2E5C5]">
          <h2 className="font-display text-2xl text-[#550B18]">Sua Sacola</h2>
          <button onClick={() => setIsCartOpen(false)} className="p-2 bg-[#F2E5C5]/50 rounded-full text-[#550B18] hover:bg-[#F2E5C5] transition">
            <X size={24} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-6 hide-scrollbar">
          {cart.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center opacity-70 space-y-4">
              <ShoppingBag size={64} className="text-[#BE9678]" />
              <p className="font-display text-xl text-[#550B18]">Sua sacola ainda está vazia.</p>
              <Button onClick={() => { setIsCartOpen(false); navigate('catalog'); }} variant="outline">Explorar Produtos</Button>
            </div>
          ) : (
            cart.map((item, index) => (
              <div key={`${item.id}-${item.size}-${item.color}-${index}`} className="flex gap-4 bg-white/60 p-3 rounded-3xl border border-white">
                <img src={item.image} alt={item.name} className="w-24 h-28 object-cover rounded-[20px]" />
                <div className="flex-1 flex flex-col justify-between py-1">
                  <div>
                    <div className="flex justify-between items-start mb-1">
                      <h4 className="font-medium text-[#3D0912] leading-tight pr-4">{item.name}</h4>
                      <button onClick={() => removeFromCart(index)} className="text-[#BE9678] hover:text-[#550B18]"><X size={16} /></button>
                    </div>
                    <p className="text-xs text-[#76524A]">Tam: {item.size} • Cor: <span className="inline-block w-3 h-3 rounded-full border border-[#F2E5C5] align-middle ml-1" style={{ backgroundColor: item.color }}></span></p>
                  </div>
                  <div className="flex items-center justify-between mt-3">
                    <div className="flex items-center gap-3 bg-[#FCF7EC] rounded-full border border-[#F2E5C5] px-2 py-1">
                      <button onClick={() => updateCartQty(index, -1)} className="p-1 text-[#550B18]"><Minus size={14} /></button>
                      <span className="text-sm font-medium w-4 text-center">{item.quantity}</span>
                      <button onClick={() => updateCartQty(index, 1)} className="p-1 text-[#550B18]"><Plus size={14} /></button>
                    </div>
                    <p className="font-semibold text-[#550B18]">{formatPrice(item.price)}</p>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {cart.length > 0 && (
          <div className="p-6 bg-white border-t border-[#F2E5C5] rounded-t-[40px] shadow-[0_-10px_40px_rgba(85,11,24,0.05)]">
            <div className="space-y-3 mb-6 text-sm">
              <div className="flex justify-between text-[#76524A]"><span>Subtotal</span><span>{formatPrice(cartTotal)}</span></div>
              <div className="flex justify-between text-[#76524A]"><span>Frete estimado</span><span>Calcular no checkout</span></div>
              <div className="flex justify-between font-display text-xl text-[#550B18] pt-3 border-t border-[#F2E5C5]">
                <span>Total</span><span>{formatPrice(cartTotal)}</span>
              </div>
            </div>
            <Button className="w-full mb-3" onClick={() => navigate('checkout')}>FINALIZAR COMPRA</Button>
            <Button variant="secondary" className="w-full bg-[#FCF7EC]" onClick={() => setIsCartOpen(false)}>Continuar Comprando</Button>
          </div>
        )}
      </div>
    </>
  );

  const SearchModal = () => (
    isSearchOpen && (
      <div className="fixed inset-0 bg-[#FCF7EC] z-[80] flex flex-col animate-in fade-in duration-300">
        <div className="p-6 flex items-center gap-4 glass-light border-b border-[#F2E5C5]">
          <Search className="text-[#550B18]" />
          <input 
            type="text" 
            autoFocus 
            placeholder="O que você procura?" 
            className="flex-1 bg-transparent border-none outline-none text-xl font-display text-[#550B18] placeholder:text-[#BE9678]"
          />
          <button onClick={() => setIsSearchOpen(false)} className="p-2 bg-[#F2E5C5]/50 rounded-full text-[#550B18]"><X size={24} /></button>
        </div>
        <div className="p-6 flex-1 overflow-y-auto">
          <h3 className="text-sm font-semibold text-[#76524A] uppercase tracking-wider mb-4">Buscas Populares</h3>
          <div className="flex flex-wrap gap-2">
            {['Macacão', 'Conjunto', 'Legging', 'Top', 'Academia', 'Corrida'].map(term => (
              <button key={term} className="px-4 py-2 bg-white rounded-full border border-[#F2E5C5] text-[#550B18] text-sm hover:bg-[#F2E5C5] transition" onClick={() => { setIsSearchOpen(false); navigate('catalog'); }}>
                {term}
              </button>
            ))}
          </div>
        </div>
      </div>
    )
  );

  // --- PAGES ---

  const HomeView = () => (
    <div className="min-h-screen pb-20 md:pb-0">
      {/* Hero Section */}
      <section className="relative pt-32 pb-16 md:pt-40 md:pb-32 px-4 md:px-8 overflow-hidden min-h-[90vh] flex items-center">
        {/* Background Concept Integrado (Imagem Fornecida) */}
        <div className="absolute inset-0 z-0 opacity-20 md:opacity-30 mix-blend-multiply pointer-events-none">
          <img 
            src="https://firebasestorage.googleapis.com/v0/b/base-arquivos.firebasestorage.app/o/Captura%20de%20tela%202026-06-10%20170206.png?alt=media&token=792c00db-847f-44f4-9c17-ce7d445b7e51" 
            alt="Conceito FLUCZ" 
            className="w-full h-full object-cover" 
          />
          {/* Gradiente para suavizar a transição com a próxima sessão */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#FCF7EC]/30 via-transparent to-[#FCF7EC]"></div>
        </div>

        {/* Abstract Background Elements Suaves */}
        <div className="absolute top-0 right-0 w-full md:w-2/3 h-full bg-[#F2E5C5]/60 z-0 rounded-bl-[100px] md:rounded-bl-[200px]"></div>
        
        <div className="container mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
          {/* Text Content */}
          <div className="max-w-xl">
            <span className="glass-light inline-block px-4 py-2 rounded-full text-xs font-bold tracking-widest text-[#550B18] uppercase mb-6 shadow-sm">Nova Coleção</span>
            <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-bold text-[#3D0912] leading-[1.1] mb-6">
              MOVIMENTO <br/><span className="text-[#550B18]">QUE VESTE VOCÊ.</span>
            </h1>
            <p className="text-lg md:text-xl text-[#76524A] mb-8 leading-relaxed max-w-md">
              Peças que acompanham seu ritmo, valorizam seu corpo e deixam sua rotina mais confortável.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button onClick={() => navigate('catalog')}>VER COLEÇÃO</Button>
              <Button variant="outline" onClick={() => navigate('catalog')} className="bg-white/50 backdrop-blur-md">EXPLORAR NOVIDADES</Button>
            </div>
          </div>

          {/* Hero Image & Floating Elements */}
          <div className="relative h-[500px] md:h-[700px] flex justify-center lg:justify-end">
            <div className="relative w-full max-w-md h-full rounded-[40px] md:rounded-[80px] overflow-hidden shadow-2xl">
              <img 
                src="https://firebasestorage.googleapis.com/v0/b/base-arquivos.firebasestorage.app/o/fit%2Fbdb087f7a8d7196de7b80ac7f035c568.jpg?alt=media&token=723a4883-9084-43c3-9a1c-b500d60d7ed6" 
                alt="Modelo usando FLUCZ" 
                className="w-full h-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#550B18]/40 to-transparent"></div>
            </div>

            {/* Floating Glass Card Desktop */}
            <div className="hidden md:flex absolute bottom-12 -left-12 glass-light p-4 rounded-3xl items-center gap-4 shadow-xl max-w-xs animate-bounce" style={{ animationDuration: '4s' }}>
              <img src={PRODUCTS[0].image} className="w-16 h-16 rounded-xl object-cover" alt="Thumb" />
              <div>
                <p className="text-sm font-bold text-[#3D0912] leading-tight">{PRODUCTS[0].name}</p>
                <p className="text-[#550B18] font-medium text-sm mt-1">{formatPrice(PRODUCTS[0].price)}</p>
              </div>
              <button className="bg-[#550B18] text-white p-2 rounded-full" onClick={() => navigate('product', PRODUCTS[0])}>
                <ChevronRight size={16} />
              </button>
            </div>

            {/* Floating Glass Label */}
            <div className="absolute top-12 -right-4 glass-wine px-6 py-3 rounded-full shadow-xl">
              <p className="text-sm font-medium">Conforto absoluto ✨</p>
            </div>
          </div>
        </div>
      </section>

      {/* Category Pills */}
      <section className="py-8 border-b border-[#F2E5C5] bg-white/30 backdrop-blur-sm">
        <div className="container mx-auto px-4">
          <div className="flex gap-4 overflow-x-auto hide-scrollbar snap-x">
            {CATEGORIES.map((cat, i) => (
              <button 
                key={cat} 
                onClick={() => navigate('catalog')}
                className={`snap-center shrink-0 px-8 py-3 rounded-full font-medium transition-all text-sm
                  ${i === 0 ? 'bg-[#550B18] text-[#F2E5C5] shadow-lg shadow-[#550B18]/20' : 'glass-light text-[#550B18] hover:bg-white'}
                `}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-24 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-display text-4xl md:text-5xl text-[#550B18] mb-4">SEUS NOVOS FAVORITOS</h2>
          <p className="text-[#76524A] text-lg max-w-2xl mx-auto">Peças versáteis para treinar, viver e se movimentar com liberdade.</p>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {PRODUCTS.slice(0, 4).map(product => (
            <ProductCard 
              key={product.id} 
              product={product} 
              onNavigate={navigate} 
              onAddToCart={addToCart}
              onToggleFav={toggleFav}
              isFav={favorites.some(p => p.id === product.id)}
            />
          ))}
        </div>
      </section>

      {/* Campaign Banner */}
      <section className="py-12 px-4 md:px-8">
        <div className="container mx-auto">
          <div className="relative rounded-[40px] md:rounded-[80px] overflow-hidden min-h-[500px] flex items-center">
            <img 
              src="https://firebasestorage.googleapis.com/v0/b/base-arquivos.firebasestorage.app/o/fit%2Feee692233ab095cbd11427b7888c9132.jpg?alt=media&token=7c2a8e86-f1aa-48fc-8715-ec1bf7f5fbf7" 
              alt="Campaign" 
              className="absolute inset-0 w-full h-full object-cover object-top"
            />
            <div className="absolute inset-0 bg-[#550B18]/30"></div>
            
            <div className="relative z-10 max-w-2xl ml-4 md:ml-16 glass-wine p-8 md:p-12 rounded-[32px] m-4">
              <h2 className="font-display text-4xl md:text-6xl text-[#F2E5C5] mb-4 leading-tight">FEITA PARA FLUIR COM VOCÊ.</h2>
              <p className="text-[#F2DAA3] text-lg md:text-xl mb-8">Conforto, sustentação e liberdade em cada movimento. Descubra a nova coleção.</p>
              <Button variant="secondary" onClick={() => navigate('catalog')}>CONHECER A COLEÇÃO</Button>
            </div>
          </div>
        </div>
      </section>

      {/* Shop By Activity */}
      {/* Shop By Activity -> Changed to Categories as requested */}
      <section className="py-24 px-4 md:px-8 bg-[#F2E5C5]/20">
        <div className="container mx-auto">
          <h2 className="font-display text-3xl md:text-4xl text-[#550B18] mb-12 text-center">PARA CADA MOMENTO</h2>
          <div className="flex overflow-x-auto hide-scrollbar gap-6 pb-8 snap-x md:justify-center">
            {[
              { name: 'Leggings', img: 'https://firebasestorage.googleapis.com/v0/b/base-arquivos.firebasestorage.app/o/fit%2Ff134a850b486e136212b179620e3a284.jpg?alt=media&token=bd847192-f1f3-4641-aaf7-02a388053b91' },
              { name: 'Tops', img: 'https://firebasestorage.googleapis.com/v0/b/base-arquivos.firebasestorage.app/o/fit%2Fc28d7d9298809077c6ca9e5df6c5af8c.jpg?alt=media&token=ddbfe5d1-6695-40ea-9784-780605ed6309' },
              { name: 'Conjuntos', img: 'https://firebasestorage.googleapis.com/v0/b/base-arquivos.firebasestorage.app/o/fit%2Fb29a670e94fa25f5d16d52f10c70745e.jpg?alt=media&token=a611a354-23ea-41f6-93be-780a8aaa9efb' }
            ].map((activity, i) => (
              <div key={i} className="relative w-80 md:w-1/3 shrink-0 aspect-[4/5] rounded-[40px] overflow-hidden group cursor-pointer snap-center" onClick={() => navigate('catalog')}>
                <img src={activity.img} alt={activity.name} className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#3D0912]/80 via-transparent to-transparent"></div>
                <div className="absolute bottom-8 left-8 right-8 flex justify-between items-center glass-light rounded-full p-2 pl-6">
                  <span className="font-display text-lg text-[#550B18]">{activity.name}</span>
                  <div className="w-10 h-10 bg-[#550B18] rounded-full flex items-center justify-center text-white">
                    <ArrowRight size={18} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Manifesto */}
      <section className="py-24 px-4 md:px-8 container mx-auto">
        <div className="glass-light border-[#BE9678]/20 rounded-[40px] md:rounded-[80px] p-8 md:p-20 text-center relative overflow-hidden shadow-xl">
          {/* Manifesto Background Concept */}
          <div className="absolute inset-0 -z-10 opacity-15 mix-blend-multiply">
            <img 
              src="https://firebasestorage.googleapis.com/v0/b/base-arquivos.firebasestorage.app/o/Captura%20de%20tela%202026-06-10%20170206.png?alt=media&token=792c00db-847f-44f4-9c17-ce7d445b7e51" 
              alt="Padrão" 
              className="w-full h-full object-cover" 
            />
          </div>
          
          <h2 className="font-display text-4xl md:text-6xl text-[#550B18] mb-8 leading-tight max-w-4xl mx-auto relative z-10">
            ROUPAS QUE ACOMPANHAM A SUA ROTINA, NÃO O CONTRÁRIO.
          </h2>
          <p className="text-lg md:text-xl text-[#76524A] max-w-2xl mx-auto mb-10 leading-relaxed relative z-10 font-medium bg-[#FCF7EC]/60 py-2 px-4 rounded-xl">
            A FLUCZ nasceu para vestir mulheres reais em movimento. Criamos peças confortáveis, versáteis e marcantes para acompanhar treinos, compromissos e todos os momentos entre um e outro.
          </p>
          <Button onClick={() => navigate('catalog')} className="relative z-10">CONHEÇA A FLUCZ</Button>
        </div>
      </section>
    </div>
  );

  const CatalogView = () => (
    <div className="min-h-screen pt-32 pb-24 px-4 md:px-8 container mx-auto">
      <div className="mb-12">
        <h1 className="font-display text-4xl md:text-5xl text-[#550B18] mb-4">ENCONTRE O SEU NOVO LOOK</h1>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <p className="text-[#76524A]">{PRODUCTS.length} produtos</p>
          <div className="flex gap-4 w-full md:w-auto">
            <button className="flex-1 md:flex-none glass-light px-6 py-3 rounded-full text-[#550B18] font-medium flex items-center justify-center gap-2">
              Filtrar <ChevronRight size={16} className="rotate-90" />
            </button>
            <select className="flex-1 md:flex-none glass-light px-6 py-3 rounded-full text-[#550B18] font-medium outline-none appearance-none">
              <option>Mais Relevantes</option>
              <option>Mais Vendidos</option>
              <option>Novidades</option>
              <option>Menor Preço</option>
            </select>
          </div>
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-8">
        {/* Sidebar Filters (Desktop) */}
        <aside className="hidden md:block w-64 shrink-0 space-y-8">
          <div>
            <h3 className="font-display text-xl text-[#550B18] mb-4">Categorias</h3>
            <ul className="space-y-3 text-[#76524A]">
              {CATEGORIES.map(cat => (
                <li key={cat}>
                  <label className="flex items-center gap-3 cursor-pointer group">
                    <div className="w-5 h-5 rounded border border-[#BE9678] group-hover:border-[#550B18] flex items-center justify-center transition-colors"></div>
                    <span className="group-hover:text-[#550B18] transition-colors">{cat}</span>
                  </label>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-display text-xl text-[#550B18] mb-4">Cores</h3>
            <div className="flex flex-wrap gap-2">
              {['#550B18', '#000000', '#F2E5C5', '#F2DAA3', '#BE9678'].map(color => (
                <button key={color} className="w-8 h-8 rounded-full border border-white shadow-sm ring-2 ring-transparent hover:ring-[#550B18]/30 transition-all" style={{ backgroundColor: color }}></button>
              ))}
            </div>
          </div>
          <div>
            <h3 className="font-display text-xl text-[#550B18] mb-4">Tamanhos</h3>
            <div className="flex flex-wrap gap-2">
              {['PP', 'P', 'M', 'G', 'GG'].map(size => (
                <button key={size} className="w-10 h-10 rounded-full border border-[#BE9678] text-[#76524A] hover:border-[#550B18] hover:text-[#550B18] transition-all flex items-center justify-center text-sm font-medium">
                  {size}
                </button>
              ))}
            </div>
          </div>
        </aside>

        {/* Product Grid */}
        <div className="flex-1">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {PRODUCTS.map(product => (
              <ProductCard 
                key={product.id} 
                product={product} 
                onNavigate={navigate} 
                onAddToCart={addToCart}
                onToggleFav={toggleFav}
                isFav={favorites.some(p => p.id === product.id)}
              />
            ))}
          </div>
          <div className="mt-16 text-center">
            <Button variant="outline" className="px-12">CARREGAR MAIS</Button>
          </div>
        </div>
      </div>
    </div>
  );

  const ProductView = ({ product }) => {
    if (!product) return null;
    const [selectedSize, setSelectedSize] = useState(product.sizes[0]);
    const [selectedColor, setSelectedColor] = useState(product.colors[0]);

    return (
      <div className="min-h-screen pt-24 md:pt-32 pb-24 container mx-auto px-4 md:px-8">
        <div className="flex text-sm text-[#76524A] mb-8 gap-2">
          <button onClick={() => navigate('home')} className="hover:text-[#550B18]">Início</button>
          <span>/</span>
          <button onClick={() => navigate('catalog')} className="hover:text-[#550B18]">{product.category}</button>
          <span>/</span>
          <span className="text-[#3D0912] font-medium">{product.name}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Image Gallery */}
          <div className="flex flex-col-reverse md:flex-row gap-4">
            {/* Thumbnails (desktop) */}
            <div className="hidden md:flex flex-col gap-4 w-20 shrink-0">
              {[1,2,3,4].map(i => (
                <div key={i} className={`w-20 h-24 rounded-2xl overflow-hidden cursor-pointer border-2 ${i === 1 ? 'border-[#550B18]' : 'border-transparent opacity-60 hover:opacity-100'}`}>
                  <img src={product.image} className="w-full h-full object-cover" alt="" />
                </div>
              ))}
            </div>
            {/* Main Image */}
            <div className="relative w-full aspect-[4/5] bg-[#F2E5C5]/30 rounded-[40px] md:rounded-[60px] overflow-hidden">
              <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
              <button 
                onClick={() => toggleFav(product)}
                className="absolute top-6 right-6 p-3 glass-light rounded-full text-[#550B18] hover:bg-white transition-colors z-10"
              >
                <Heart className="w-6 h-6" fill={favorites.some(p => p.id === product.id) ? '#550B18' : 'none'} color="#550B18" />
              </button>
            </div>
          </div>

          {/* Product Info */}
          <div className="flex flex-col">
            <h1 className="font-display text-4xl md:text-5xl text-[#3D0912] mb-2">{product.name}</h1>
            <div className="flex items-center gap-4 mb-6">
              <div className="flex items-center text-[#BE9678]">
                {[...Array(5)].map((_, i) => <Star key={i} size={18} fill={i < Math.floor(product.rating) ? "currentColor" : "none"} />)}
              </div>
              <span className="text-[#76524A] text-sm underline cursor-pointer">Ver 24 avaliações</span>
            </div>
            
            <div className="text-3xl font-display text-[#550B18] mb-2">{formatPrice(product.price)}</div>
            <p className="text-[#76524A] text-sm mb-8">ou 6x de {formatPrice(product.price / 6)} sem juros. <span className="text-[#550B18] font-semibold">5% OFF no PIX.</span></p>

            <p className="text-[#76524A] leading-relaxed mb-8">
              Modelagem confortável com ajuste anatômico, toque macio e liberdade para acompanhar seus movimentos ao longo do dia. O {product.name.toLowerCase()} é a peça-chave para quem busca performance sem abrir mão do estilo.
            </p>

            {/* Colors */}
            <div className="mb-8">
              <div className="flex justify-between items-end mb-3">
                <span className="text-[#3D0912] font-medium">Cor</span>
              </div>
              <div className="flex gap-3">
                {product.colors.map(color => (
                  <button 
                    key={color} 
                    onClick={() => setSelectedColor(color)}
                    className={`w-12 h-12 rounded-full border-2 transition-all ${selectedColor === color ? 'border-[#550B18] p-1' : 'border-transparent shadow-md hover:scale-110'}`}
                  >
                    <div className="w-full h-full rounded-full border border-black/10" style={{ backgroundColor: color }}></div>
                  </button>
                ))}
              </div>
            </div>

            {/* Sizes */}
            <div className="mb-10">
              <div className="flex justify-between items-end mb-3">
                <span className="text-[#3D0912] font-medium">Tamanho</span>
                <span className="text-[#76524A] text-sm underline cursor-pointer hover:text-[#550B18]">Guia de medidas</span>
              </div>
              <div className="flex flex-wrap gap-3">
                {product.sizes.map(size => (
                  <button 
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`w-14 h-14 rounded-2xl flex items-center justify-center font-medium transition-all ${
                      selectedSize === size 
                        ? 'bg-[#550B18] text-[#F2E5C5] shadow-lg' 
                        : 'bg-white border border-[#F2E5C5] text-[#76524A] hover:border-[#550B18]'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-col gap-4 mb-12">
              <Button 
                onClick={() => addToCart(product, selectedSize, selectedColor)} 
                className="w-full py-4 text-lg"
              >
                ADICIONAR À SACOLA
              </Button>
              <Button 
                variant="secondary"
                onClick={() => { addToCart(product, selectedSize, selectedColor); navigate('checkout'); }} 
                className="w-full py-4 text-lg"
              >
                COMPRAR AGORA
              </Button>
            </div>

            {/* Accordions (Mocked static) */}
            <div className="space-y-4 border-t border-[#F2E5C5] pt-8">
              {[
                { title: 'Detalhes da peça', desc: 'Cós alto duplo para maior sustentação. Costuras planas anti-atrito. Bolso interno invisível.' },
                { title: 'Tecido e composição', desc: '84% Poliamida, 16% Elastano. Proteção UV50+. Tecnologia de secagem rápida.' },
                { title: 'Como cuidar', desc: 'Lavar à mão ou em ciclo delicado. Não usar alvejante. Secar à sombra.' }
              ].map((acc, i) => (
                <details key={i} className="group glass-light rounded-2xl [&_summary::-webkit-details-marker]:hidden">
                  <summary className="flex items-center justify-between p-4 font-medium text-[#3D0912] cursor-pointer">
                    {acc.title}
                    <span className="transition group-open:rotate-180 text-[#550B18]"><ChevronRight size={20} /></span>
                  </summary>
                  <div className="p-4 pt-0 text-sm text-[#76524A] leading-relaxed">
                    {acc.desc}
                  </div>
                </details>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  };

  const CheckoutView = () => (
    <div className="min-h-screen pt-32 pb-24 container mx-auto px-4 md:px-8 max-w-6xl">
      <h1 className="font-display text-4xl text-[#550B18] mb-8 text-center md:text-left">Checkout Seguro</h1>
      
      <div className="flex flex-col lg:flex-row gap-12">
        {/* Left: Steps */}
        <div className="flex-1 space-y-8">
          {/* Step 1: Info */}
          <div className="bg-white/60 rounded-[32px] p-6 md:p-8 border border-white shadow-sm">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-10 h-10 bg-[#550B18] text-[#F2E5C5] rounded-full flex items-center justify-center font-bold">1</div>
              <h2 className="font-display text-2xl text-[#3D0912]">Identificação</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input type="text" placeholder="Nome Completo" className="w-full bg-[#FCF7EC] border border-[#F2E5C5] rounded-xl px-4 py-3 outline-none focus:border-[#550B18]" />
              <input type="email" placeholder="E-mail" className="w-full bg-[#FCF7EC] border border-[#F2E5C5] rounded-xl px-4 py-3 outline-none focus:border-[#550B18]" />
              <input type="text" placeholder="CPF" className="w-full bg-[#FCF7EC] border border-[#F2E5C5] rounded-xl px-4 py-3 outline-none focus:border-[#550B18]" />
              <input type="tel" placeholder="Telefone" className="w-full bg-[#FCF7EC] border border-[#F2E5C5] rounded-xl px-4 py-3 outline-none focus:border-[#550B18]" />
            </div>
          </div>

          {/* Step 2: Shipping */}
          <div className="bg-white/60 rounded-[32px] p-6 md:p-8 border border-white shadow-sm opacity-50 pointer-events-none">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-10 h-10 bg-[#F2E5C5] text-[#550B18] rounded-full flex items-center justify-center font-bold">2</div>
              <h2 className="font-display text-2xl text-[#3D0912]">Entrega</h2>
            </div>
            <p className="text-sm text-[#76524A]">Preencha a identificação para calcular o frete.</p>
          </div>

          {/* Step 3: Payment */}
          <div className="bg-white/60 rounded-[32px] p-6 md:p-8 border border-white shadow-sm opacity-50 pointer-events-none">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-10 h-10 bg-[#F2E5C5] text-[#550B18] rounded-full flex items-center justify-center font-bold">3</div>
              <h2 className="font-display text-2xl text-[#3D0912]">Pagamento</h2>
            </div>
          </div>
        </div>

        {/* Right: Summary */}
        <div className="w-full lg:w-[400px]">
          <div className="glass-light rounded-[32px] p-6 md:p-8 sticky top-32">
            <h3 className="font-display text-2xl text-[#3D0912] mb-6">Resumo do Pedido</h3>
            
            <div className="space-y-4 mb-6 max-h-60 overflow-y-auto hide-scrollbar">
              {cart.map((item, index) => (
                <div key={index} className="flex gap-4 items-center">
                  <div className="relative">
                    <img src={item.image} className="w-16 h-20 object-cover rounded-xl" alt="" />
                    <span className="absolute -top-2 -right-2 w-5 h-5 bg-[#550B18] text-[#F2E5C5] text-xs flex items-center justify-center rounded-full">{item.quantity}</span>
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-[#3D0912] leading-tight line-clamp-1">{item.name}</p>
                    <p className="text-xs text-[#76524A]">Tam: {item.size}</p>
                    <p className="text-[#550B18] font-semibold text-sm mt-1">{formatPrice(item.price)}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="border-t border-[#F2E5C5] pt-4 space-y-3 text-sm text-[#76524A]">
              <div className="flex justify-between"><span>Subtotal</span><span>{formatPrice(cartTotal)}</span></div>
              <div className="flex justify-between"><span>Frete</span><span>A calcular</span></div>
              <div className="flex justify-between font-display text-2xl text-[#550B18] pt-4 border-t border-[#F2E5C5]">
                <span>Total</span><span>{formatPrice(cartTotal)}</span>
              </div>
            </div>

            <Button className="w-full mt-8" onClick={() => alert('MVP: Funcionalidade de pagamento simulada.')}>FINALIZAR COMPRA</Button>
            
            <div className="mt-6 flex flex-col gap-3">
              <div className="flex items-center gap-3 text-xs text-[#76524A] bg-white/50 p-2 rounded-lg">
                <Check size={16} className="text-[#550B18]" /> <span>Compra Segura e Criptografada</span>
              </div>
              <div className="flex items-center gap-3 text-xs text-[#76524A] bg-white/50 p-2 rounded-lg">
                <Package size={16} className="text-[#550B18]" /> <span>Troca facilitada em até 30 dias</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const AccountView = () => (
    <div className="min-h-screen pt-32 pb-24 container mx-auto px-4 md:px-8 max-w-5xl">
      <div className="flex flex-col md:flex-row gap-12">
        {/* Sidebar */}
        <aside className="w-full md:w-64 shrink-0">
          <div className="glass-light p-6 rounded-[32px] flex items-center gap-4 mb-6">
            <div className="w-16 h-16 bg-[#550B18] text-[#F2E5C5] rounded-full flex items-center justify-center font-display text-2xl">
              CM
            </div>
            <div>
              <h3 className="font-medium text-[#3D0912]">Carolina M.</h3>
              <p className="text-xs text-[#76524A]">Cliente FLUCZ</p>
            </div>
          </div>
          <nav className="flex flex-col gap-2">
            {['Meus Pedidos', 'Dados Pessoais', 'Endereços', 'Favoritos', 'Sair'].map((item, i) => (
              <button 
                key={item}
                className={`text-left px-6 py-4 rounded-2xl font-medium transition-colors ${i === 0 ? 'bg-[#550B18] text-[#F2E5C5]' : 'text-[#76524A] hover:bg-[#F2E5C5]/50'}`}
                onClick={i === 3 ? () => navigate('favorites') : undefined}
              >
                {item}
              </button>
            ))}
          </nav>
        </aside>

        {/* Content */}
        <div className="flex-1">
          <h2 className="font-display text-3xl text-[#550B18] mb-8">Meus Pedidos</h2>
          
          <div className="space-y-6">
            {/* Mock Order Card */}
            <div className="bg-white/60 border border-white rounded-[32px] p-6 shadow-sm">
              <div className="flex flex-wrap gap-4 items-center justify-between mb-6 border-b border-[#F2E5C5] pb-4">
                <div>
                  <p className="text-sm text-[#76524A]">Pedido realizado em</p>
                  <p className="font-medium text-[#3D0912]">10 de Junho, 2026</p>
                </div>
                <div>
                  <p className="text-sm text-[#76524A]">Total</p>
                  <p className="font-medium text-[#3D0912]">R$ 289,90</p>
                </div>
                <div>
                  <p className="text-sm text-[#76524A]">Pedido nº</p>
                  <p className="font-medium text-[#3D0912]">#FZ-9824</p>
                </div>
                <div className="bg-[#BE9678]/20 text-[#550B18] px-4 py-2 rounded-full text-sm font-semibold">
                  Em separação
                </div>
              </div>

              <div className="flex items-center gap-6">
                <img src={PRODUCTS[0].image} className="w-20 h-24 object-cover rounded-2xl" alt="" />
                <div className="flex-1">
                  <h4 className="font-medium text-[#3D0912]">{PRODUCTS[0].name}</h4>
                  <p className="text-sm text-[#76524A]">Tamanho M • Cor Vinho</p>
                  <p className="text-sm text-[#76524A] mt-1">Qtd: 1</p>
                </div>
                <Button variant="outline" className="hidden sm:flex text-sm py-2 px-4">Ver Detalhes</Button>
              </div>
            </div>

             {/* Mock Order Card 2 */}
             <div className="bg-white/60 border border-white rounded-[32px] p-6 shadow-sm opacity-70">
              <div className="flex flex-wrap gap-4 items-center justify-between mb-6 border-b border-[#F2E5C5] pb-4">
                <div>
                  <p className="text-sm text-[#76524A]">Pedido realizado em</p>
                  <p className="font-medium text-[#3D0912]">15 de Maio, 2026</p>
                </div>
                <div>
                  <p className="text-sm text-[#76524A]">Total</p>
                  <p className="font-medium text-[#3D0912]">R$ 439,80</p>
                </div>
                <div>
                  <p className="text-sm text-[#76524A]">Pedido nº</p>
                  <p className="font-medium text-[#3D0912]">#FZ-8431</p>
                </div>
                <div className="bg-green-100 text-green-800 px-4 py-2 rounded-full text-sm font-semibold">
                  Entregue
                </div>
              </div>

              <div className="flex items-center gap-6">
                <div className="flex -space-x-4">
                  <img src={PRODUCTS[3].image} className="w-20 h-24 object-cover rounded-2xl border-2 border-white" alt="" />
                  <img src={PRODUCTS[13].image} className="w-20 h-24 object-cover rounded-2xl border-2 border-white" alt="" />
                </div>
                <div className="flex-1">
                  <h4 className="font-medium text-[#3D0912]">2 produtos</h4>
                  <p className="text-sm text-[#76524A]">Conjunto Flow Areia, Legging Sculpt Preta</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const FavoritesView = () => (
    <div className="min-h-screen pt-32 pb-24 px-4 md:px-8 container mx-auto">
      <h1 className="font-display text-4xl md:text-5xl text-[#550B18] mb-4">Meus Favoritos</h1>
      {favorites.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 text-center opacity-70">
          <Heart size={64} className="text-[#BE9678] mb-4" />
          <p className="font-display text-2xl text-[#550B18] mb-6">Você ainda não salvou nenhum produto.</p>
          <Button onClick={() => navigate('catalog')}>Explorar Novidades</Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 mt-12">
          {favorites.map(product => (
            <ProductCard 
              key={product.id} 
              product={product} 
              onNavigate={navigate} 
              onAddToCart={addToCart}
              onToggleFav={toggleFav}
              isFav={true}
            />
          ))}
        </div>
      )}
    </div>
  );

  // --- MAIN RENDER ---
  return (
    <div className="relative w-full">
      <Header />
      <SearchModal />
      <CartDrawer />

      <main>
        {currentView === 'home' && <HomeView />}
        {currentView === 'catalog' && <CatalogView />}
        {currentView === 'product' && <ProductView product={selectedProduct} />}
        {currentView === 'checkout' && <CheckoutView />}
        {currentView === 'account' && <AccountView />}
        {currentView === 'favorites' && <FavoritesView />}
      </main>

      {/* Hide footer on checkout for a cleaner flow */}
      {currentView !== 'checkout' && <Footer />}
    </div>
  );
}