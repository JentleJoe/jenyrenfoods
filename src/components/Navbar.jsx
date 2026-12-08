import { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronDown, Wheat } from 'lucide-react';

const products = [
  { name: 'ChinChin', href: '/products/chinchin' },
  { name: 'Plantain Flour', href: '/products/plantain-flour' },
  { name: 'Beans Flour', href: '/products/beans-flour' },
  { name: 'Soybean Powder', href: '/products/soybean-powder' },
  { name: 'Tigernut Powder', href: '/products/tigernut-powder' },
];

// Active and hover states use brown text with a honey underline, so the
// accent stays honey while the text keeps readable contrast.
const navLinkClass = (active) =>
  `font-medium underline-offset-8 decoration-2 transition-colors duration-200 ${
    active
      ? 'text-brown-900 underline decoration-honey-500'
      : 'text-brown-700 hover:text-brown-900 hover:underline hover:decoration-honey-400'
  }`;

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isProductsOpen, setIsProductsOpen] = useState(false);
  const [isMobileProductsOpen, setIsMobileProductsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { pathname } = useLocation();
  const dropdownRef = useRef(null);

  const isActive = (href) => pathname === href || pathname === `${href}/`;
  const inProducts = pathname.startsWith('/products');

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close every menu on navigation.
  useEffect(() => {
    setIsOpen(false);
    setIsProductsOpen(false);
    setIsMobileProductsOpen(false);
  }, [pathname]);

  // Escape closes menus; a click outside closes the desktop dropdown.
  useEffect(() => {
    if (!isOpen && !isProductsOpen) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setIsOpen(false);
        setIsProductsOpen(false);
      }
    };
    const onPointer = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setIsProductsOpen(false);
      }
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onPointer);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onPointer);
    };
  }, [isOpen, isProductsOpen]);

  const solid = isScrolled || isOpen;

  return (
    <nav
      aria-label="Main"
      className={`fixed w-full top-0 z-50 transition-[background-color,box-shadow] duration-300 ${
        solid ? 'bg-cream-50 shadow-lg border-b border-cream-300' : 'bg-transparent'
      }`}
    >
      <div className="container-custom px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <Link to="/" className="flex items-center gap-2 text-2xl font-bold text-brown-800">
            <span className="w-10 h-10 bg-honey-gradient rounded-full flex items-center justify-center shadow-md" aria-hidden="true">
              <Wheat className="w-6 h-6 text-brown-800" />
            </span>
            Jenyrenfoods
          </Link>

          {/* Desktop navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link to="/" className={navLinkClass(isActive('/'))} aria-current={isActive('/') ? 'page' : undefined}>
              Home
            </Link>
            <Link to="/pricing" className={navLinkClass(isActive('/pricing'))} aria-current={isActive('/pricing') ? 'page' : undefined}>
              Pricing
            </Link>

            <div
              ref={dropdownRef}
              className="relative"
              onMouseEnter={() => setIsProductsOpen(true)}
              onMouseLeave={() => setIsProductsOpen(false)}
            >
              <button
                type="button"
                className={`flex items-center gap-1 ${navLinkClass(inProducts)}`}
                aria-expanded={isProductsOpen}
                aria-controls="products-menu"
                onClick={() => setIsProductsOpen((open) => !open)}
              >
                Products
                <ChevronDown
                  aria-hidden="true"
                  className={`w-4 h-4 transition-transform duration-200 ${isProductsOpen ? 'rotate-180' : ''}`}
                />
              </button>

              {/* pt-2 bridges the gap so the pointer can travel into the panel */}
              <div
                id="products-menu"
                className={`absolute top-full left-0 pt-2 w-52 transition-[opacity,transform,visibility] duration-200 ease-out origin-top ${
                  isProductsOpen
                    ? 'visible opacity-100 translate-y-0'
                    : 'invisible opacity-0 -translate-y-1'
                }`}
              >
                <ul className="bg-cream-50 rounded-lg shadow-xl border border-cream-300 py-2">
                  <li>
                    <Link
                      to="/products"
                      className="block px-4 py-2 font-medium text-brown-800 hover:bg-honey-100"
                      aria-current={isActive('/products') ? 'page' : undefined}
                    >
                      All Products
                    </Link>
                  </li>
                  <li role="presentation" className="border-t border-cream-300 my-1" />
                  {products.map((product) => (
                    <li key={product.name}>
                      <Link
                        to={product.href}
                        className={`block px-4 py-2 hover:bg-honey-100 hover:text-brown-900 ${
                          isActive(product.href) ? 'text-brown-900 font-semibold bg-honey-50' : 'text-brown-700'
                        }`}
                        aria-current={isActive(product.href) ? 'page' : undefined}
                      >
                        {product.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <Link to="/contact" className={navLinkClass(isActive('/contact'))} aria-current={isActive('/contact') ? 'page' : undefined}>
              Contact
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            type="button"
            className="md:hidden p-3 -mr-2 rounded-lg hover:bg-cream-200 transition-colors"
            onClick={() => setIsOpen((open) => !open)}
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
            aria-label={isOpen ? 'Close menu' : 'Open menu'}
          >
            <span className="relative block w-6 h-6" aria-hidden="true">
              <span className={`absolute left-0 block w-6 h-0.5 bg-brown-700 transition-transform duration-300 ease-out
                ${isOpen ? 'top-1/2 -translate-y-1/2 rotate-45' : 'top-1'}`} />
              <span className={`absolute left-0 top-1/2 -translate-y-1/2 block w-6 h-0.5 bg-brown-700 transition-opacity duration-200
                ${isOpen ? 'opacity-0' : 'opacity-100'}`} />
              <span className={`absolute left-0 block w-6 h-0.5 bg-brown-700 transition-transform duration-300 ease-out
                ${isOpen ? 'top-1/2 -translate-y-1/2 -rotate-45' : 'bottom-1'}`} />
            </span>
          </button>
        </div>

        {/* Mobile navigation: `invisible` when closed keeps hidden links out of the tab order */}
        <div
          id="mobile-menu"
          className={`md:hidden overflow-hidden transition-[max-height,opacity,visibility] duration-300 ease-out ${
            isOpen ? 'visible max-h-[32rem] opacity-100' : 'invisible max-h-0 opacity-0'
          }`}
        >
          <ul className="border-t border-cream-300 py-2 flex flex-col">
            <li>
              <Link to="/" className={`block py-3 ${navLinkClass(isActive('/'))}`} aria-current={isActive('/') ? 'page' : undefined}>
                Home
              </Link>
            </li>
            <li>
              <Link to="/pricing" className={`block py-3 ${navLinkClass(isActive('/pricing'))}`} aria-current={isActive('/pricing') ? 'page' : undefined}>
                Pricing
              </Link>
            </li>
            <li>
              <button
                type="button"
                className={`flex items-center justify-between w-full py-3 ${navLinkClass(inProducts)}`}
                aria-expanded={isMobileProductsOpen}
                aria-controls="mobile-products-menu"
                onClick={() => setIsMobileProductsOpen((open) => !open)}
              >
                Products
                <ChevronDown
                  aria-hidden="true"
                  className={`w-4 h-4 transition-transform duration-200 ${isMobileProductsOpen ? 'rotate-180' : ''}`}
                />
              </button>
              <ul
                id="mobile-products-menu"
                className={`ml-4 overflow-hidden transition-[max-height,opacity,visibility] duration-300 ease-out ${
                  isMobileProductsOpen ? 'visible max-h-80 opacity-100' : 'invisible max-h-0 opacity-0'
                }`}
              >
                <li>
                  <Link to="/products" className={`block py-2.5 ${navLinkClass(isActive('/products'))}`} aria-current={isActive('/products') ? 'page' : undefined}>
                    All Products
                  </Link>
                </li>
                {products.map((product) => (
                  <li key={product.name}>
                    <Link
                      to={product.href}
                      className={`block py-2.5 ${navLinkClass(isActive(product.href))}`}
                      aria-current={isActive(product.href) ? 'page' : undefined}
                    >
                      {product.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </li>
            <li>
              <Link to="/contact" className={`block py-3 ${navLinkClass(isActive('/contact'))}`} aria-current={isActive('/contact') ? 'page' : undefined}>
                Contact
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
