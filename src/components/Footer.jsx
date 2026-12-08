import { Facebook, Mail, Phone, MapPin, Wheat } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import {
  SALES_PHONE, SALES_PHONE_DISPLAY, ALT_PHONE, ALT_PHONE_DISPLAY, EMAIL, ADDRESS,
  telLink, whatsappLink,
} from '../lib/contact';

const products = [
  { name: 'ChinChin', href: '/products/chinchin' },
  { name: 'Plantain Flour', href: '/products/plantain-flour' },
  { name: 'Beans Flour', href: '/products/beans-flour' },
  { name: 'Soybean Powder', href: '/products/soybean-powder' },
  { name: 'Tigernut Powder', href: '/products/tigernut-powder' },
];

const quickLinks = [
  { name: 'About Us', href: '/#about' },
  { name: 'Products', href: '/products' },
  { name: 'Pricing', href: '/pricing' },
  { name: 'Contact', href: '/contact' },
];

const phones = [
  { number: SALES_PHONE, display: SALES_PHONE_DISPLAY },
  { number: ALT_PHONE, display: ALT_PHONE_DISPLAY },
];

const linkClass = 'text-cream-200 hover:text-honey-300 transition-colors';

const Footer = () => {
  return (
    <footer className="bg-brown-gradient text-cream-100">
      <div className="container-custom px-6 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 py-16">
          <div>
            <div className="flex items-center gap-2 mb-6">
              <span className="w-10 h-10 bg-honey-gradient rounded-full flex items-center justify-center shadow-lg" aria-hidden="true">
                <Wheat className="w-6 h-6 text-brown-800" />
              </span>
              <span className="text-2xl font-bold text-cream-50">Jenyrenfoods</span>
            </div>
            <p className="text-cream-200 mb-6 leading-relaxed">
              Premium African food products crafted with tradition and care.
              Bringing authentic flavors to your table since 2023.
            </p>
            <a
              href="https://www.facebook.com/share/1LRK9jrtDR/?mibextid=LQQJ4d"
              target="_blank"
              rel="noopener noreferrer"
              className="w-11 h-11 bg-brown-600 rounded-full inline-flex items-center justify-center hover:bg-honey-600 hover:text-brown-900 text-cream-100 transition-colors shadow-md"
              aria-label="Jenyrenfoods on Facebook"
            >
              <Facebook className="w-5 h-5" aria-hidden="true" />
            </a>
          </div>

          <nav aria-labelledby="footer-products">
            <h2 id="footer-products" className="text-lg font-semibold mb-6 text-cream-50">Our Products</h2>
            <ul className="space-y-3">
              {products.map((product) => (
                <li key={product.name}>
                  <Link to={product.href} className={linkClass}>{product.name}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-labelledby="footer-links">
            <h2 id="footer-links" className="text-lg font-semibold mb-6 text-cream-50">Quick Links</h2>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link to={link.href} className={linkClass}>{link.name}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="text-lg font-semibold mb-6 text-cream-50">Get in Touch</h2>
            <address className="not-italic space-y-4">
              <p className="flex items-start gap-3">
                <MapPin className="w-5 h-5 mt-0.5 text-honey-400 flex-shrink-0" aria-hidden="true" />
                <span className="text-cream-200">{ADDRESS}</span>
              </p>

              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 mt-2.5 text-honey-400 flex-shrink-0" aria-hidden="true" />
                <ul className="flex flex-col">
                  {phones.map(({ number, display }) => (
                    <li key={number} className="flex items-center gap-1">
                      <a href={telLink(number)} className={`${linkClass} py-2`}>
                        {display}
                      </a>
                      <a
                        href={whatsappLink(undefined, number)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center w-10 h-10 rounded-full hover:bg-brown-600 transition-colors"
                        aria-label={`WhatsApp ${display}`}
                      >
                        <FaWhatsapp className="w-5 h-5 text-[#25D366]" aria-hidden="true" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <p className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-honey-400 flex-shrink-0" aria-hidden="true" />
                <a href={`mailto:${EMAIL}`} className={`${linkClass} break-all`}>
                  {EMAIL}
                </a>
              </p>
            </address>
          </div>
        </div>

        <div className="border-t border-brown-600 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-cream-300 text-sm">
              © <span suppressHydrationWarning>{new Date().getFullYear()}</span> Jenyrenfoods. All rights reserved.
            </p>
            <a
              href="https://joshuaoseghale.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-cream-300 hover:text-honey-300 text-sm transition-colors"
            >
              Built by Joshua Oseghale
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
