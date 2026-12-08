import { CheckCircle, ArrowLeft, ArrowRight, Phone, Mail } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import { SALES_PHONE_DISPLAY, EMAIL, telLink, whatsappLink } from '../lib/contact';

/**
 * Product page for products ordered by message (no package picker yet).
 */
const ProductOrderPage = ({ productName, productDescription }) => {
  return (
    <div className="pt-20 min-h-screen bg-gradient-to-br from-cream-50 to-honey-50">
      <div className="container-custom px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center py-8 md:py-16">
          <div className="mb-8">
            <Link
              to="/products"
              className="inline-flex items-center py-2 text-brown-700 hover:text-brown-900 underline-offset-4 hover:underline"
            >
              <ArrowLeft className="w-4 h-4 mr-2" aria-hidden="true" />
              Back to All Products
            </Link>
          </div>

          <p className="inline-flex items-center px-4 py-2 bg-forest-50 rounded-full text-forest-800 font-medium mb-6 border border-forest-100">
            <CheckCircle className="w-4 h-4 mr-2" aria-hidden="true" />
            Available now
          </p>

          <h1 className="text-4xl md:text-6xl font-bold text-brown-900 mb-6 text-balance">
            {productName}
          </h1>

          <p className="text-xl text-brown-600 mb-10 max-w-2xl mx-auto leading-relaxed text-pretty">
            {productDescription}
          </p>

          <section className="bg-white rounded-3xl shadow-lg p-6 sm:p-8 md:p-12 mb-8" aria-labelledby="order-heading">
            <h2 id="order-heading" className="text-2xl font-bold text-brown-900 mb-3">
              Order {productName}
            </h2>
            <p className="text-brown-600 mb-8 max-w-xl mx-auto text-pretty">
              Message or call us to confirm pack sizes, current prices and delivery to your area.
            </p>
            <div className="flex flex-col sm:flex-row flex-wrap gap-4 justify-center">
              <a
                href={whatsappLink(`Hello Jenyrenfoods, I'd like to order ${productName}.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-6 py-3 bg-forest-700 text-white rounded-lg hover:bg-forest-800 transition-colors font-semibold shadow-md"
              >
                <FaWhatsapp className="w-5 h-5 mr-2" aria-hidden="true" />
                Order on WhatsApp
              </a>
              <a
                href={telLink()}
                className="inline-flex items-center justify-center px-6 py-3 bg-honey-500 text-brown-800 rounded-lg hover:bg-honey-600 transition-colors font-semibold shadow-md"
              >
                <Phone className="w-5 h-5 mr-2" aria-hidden="true" />
                Call {SALES_PHONE_DISPLAY}
              </a>
              <a
                href={`mailto:${EMAIL}?subject=${encodeURIComponent(`${productName} order`)}`}
                className="inline-flex items-center justify-center px-6 py-3 border-2 border-brown-400 text-brown-700 rounded-lg hover:bg-cream-100 hover:border-brown-500 transition-colors font-medium"
              >
                <Mail className="w-5 h-5 mr-2" aria-hidden="true" />
                Email us
              </a>
            </div>
          </section>

          <Link
            to="/pricing"
            className="inline-flex items-center py-2 font-semibold text-brown-800 underline decoration-honey-500 decoration-2 underline-offset-4 hover:text-brown-900 group"
          >
            See wholesale prices
            <ArrowRight className="w-4 h-4 ml-2 transition-transform motion-safe:group-hover:translate-x-1" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ProductOrderPage;
