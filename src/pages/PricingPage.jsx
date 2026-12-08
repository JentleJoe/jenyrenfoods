import { Package, ShoppingCart, Info, Phone, Mail } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import { chinChinPackages, chinChinOrderMessage } from '../lib/chinchinPackages';
import {
  SALES_PHONE_DISPLAY, ALT_PHONE, ALT_PHONE_DISPLAY, EMAIL, telLink, whatsappLink,
} from '../lib/contact';

const organicFoodsPricing = [
  {
    category: 'Date Powders',
    items: [
      { name: '200g Date Powder', price: '₦30,000', note: '1 Carton = 12 packs' },
      { name: '400g Date Powder', price: '₦60,000', note: '1 Carton = 12 packs' },
    ],
  },
  {
    category: 'Tiger Nut Products',
    items: [
      { name: '500g Tiger Nut Powder', price: '₦42,000', note: '1 Carton = 12 packs' },
      { name: '200g Tiger Nut Powder', price: '₦18,000', note: '₦1,500 per pack | 1 Carton = 12 packs' },
    ],
  },
  {
    category: 'Flour & Cereal Products',
    items: [
      { name: '500g 3-in-1 Pap', price: '₦42,000', note: '1 Carton = 12 packs' },
      { name: '500g Tombrown Cereal', price: '₦42,000', note: '1 Carton = 12 packs' },
      { name: '500g Beans Flour', price: '₦24,000', note: '1 Carton = 12 packs' },
      { name: '500g Puff Puff Mix', price: '₦30,000', note: '1 Carton = 12 packs' },
    ],
  },
  {
    category: 'Specialty Products',
    items: [
      { name: 'Date Seed Coffee', price: '₦24,000', note: '1 Carton = 12 packs' },
      { name: '500g Soymilk Powder', price: '₦36,000', note: '1 Carton = 12 packs' },
    ],
  },
  {
    category: 'Plantain & Fufu Flour',
    items: [
      { name: '1kg Plantain Flour', price: '₦5,000', note: 'Carton pricing available' },
      { name: '500g Plantain Flour', price: '₦2,500', note: 'Carton pricing available' },
      { name: '1kg Fufu Flour', price: '₦4,000', note: 'Carton pricing available' },
      { name: '500g Fufu Flour', price: '₦2,000', note: 'Carton pricing available' },
    ],
  },
];

const faqs = [
  {
    q: 'What payment methods do you accept?',
    a: 'We accept bank transfers, mobile money, and cash on delivery for local orders. For wholesale orders, we offer flexible payment terms.',
  },
  {
    q: 'Do you offer delivery services?',
    a: 'Yes! We provide delivery services within Delta State and surrounding areas. Delivery fees vary by location and order size.',
  },
  {
    q: 'Is there a minimum order quantity for wholesale?',
    a: 'Minimum order quantities vary by product. Contact our sales team for specific requirements and bulk pricing discounts.',
  },
  {
    q: 'How fresh are your products?',
    a: 'All our products are made fresh to order with natural preservation methods. We guarantee freshness and quality in every package.',
  },
];

const whatsappButton = 'inline-flex items-center justify-center px-6 py-3 bg-forest-700 text-white rounded-lg hover:bg-forest-800 transition-colors font-semibold shadow-md';

const PricingPage = () => {
  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="bg-warm-gradient py-12 md:py-20">
        <div className="container-custom px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-brown-800 mb-6">
            Our <span className="text-accent">Pricing</span>
          </h1>
          <p className="text-xl text-brown-600 max-w-3xl mx-auto text-pretty">
            Transparent pricing for premium African food products. Quality ingredients,
            authentic flavors, and competitive wholesale rates.
          </p>
        </div>
      </section>

      {/* ChinChin */}
      <section className="section-padding bg-cream-50">
        <div className="container-custom px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-4">
              <Package className="w-8 h-8 text-brown-700 flex-shrink-0" aria-hidden="true" />
              <h2 className="text-3xl md:text-4xl font-bold text-brown-800">
                Premium ChinChin Packages
              </h2>
            </div>
            <p className="text-xl text-brown-600 max-w-2xl mx-auto text-pretty">
              Our signature product. Choose the package size that suits you and order on WhatsApp.
            </p>
          </div>

          <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 pt-3">
            {chinChinPackages.map((pkg) => (
              <li
                key={pkg.name}
                className={`relative flex flex-col rounded-3xl p-6 text-center transition-shadow duration-300 hover:shadow-xl ${
                  pkg.popular
                    ? 'bg-honey-50 border-2 border-honey-400 shadow-lg'
                    : 'bg-cream-50 border border-cream-300 shadow-md'
                }`}
              >
                {pkg.popular && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 whitespace-nowrap bg-honey-500 text-brown-800 px-4 py-1 rounded-full text-sm font-semibold shadow-md">
                    Most Popular
                  </span>
                )}
                <h3 className="text-xl font-bold text-brown-800 mb-2">{pkg.name}</h3>
                <p className="text-3xl font-bold text-honey-900 mb-4 tabular-nums">{pkg.price}</p>
                <p className="text-brown-600 text-sm mb-6 text-pretty">{pkg.description}</p>
                <a
                  href={whatsappLink(chinChinOrderMessage(pkg))}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`mt-auto w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-lg font-semibold transition-colors border-2 ${
                    pkg.popular
                      ? 'bg-honey-500 text-brown-800 border-honey-500 hover:bg-honey-600 hover:border-honey-600'
                      : 'bg-cream-100 text-brown-800 border-cream-300 hover:bg-honey-100 hover:border-honey-400'
                  }`}
                >
                  <FaWhatsapp className="w-5 h-5" aria-hidden="true" />
                  Order {pkg.name}
                </a>
              </li>
            ))}
          </ul>

          <div className="mt-12 bg-honey-50 rounded-2xl p-8 border border-honey-200 text-center">
            <h3 className="text-2xl font-bold text-brown-800 mb-4">Prefer to talk to us?</h3>
            <p className="text-brown-600 mb-6">Call or message us to place your order and arrange delivery.</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href={telLink()} className="inline-flex items-center justify-center px-6 py-3 bg-honey-500 text-brown-800 rounded-lg hover:bg-honey-600 transition-colors font-semibold shadow-md">
                <Phone className="w-5 h-5 mr-2" aria-hidden="true" />
                Call {SALES_PHONE_DISPLAY}
              </a>
              <a href={whatsappLink('Hello Jenyrenfoods, I\'d like to order ChinChin.')} target="_blank" rel="noopener noreferrer" className={whatsappButton}>
                <FaWhatsapp className="w-5 h-5 mr-2" aria-hidden="true" />
                WhatsApp Order
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Wholesale */}
      <section className="section-padding bg-cream-100">
        <div className="container-custom px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-4">
              <ShoppingCart className="w-8 h-8 text-brown-700 flex-shrink-0" aria-hidden="true" />
              <h2 className="text-3xl md:text-4xl font-bold text-brown-800">
                Other Premium Products Available
              </h2>
            </div>
            <p className="text-xl text-brown-600 max-w-3xl mx-auto text-pretty">
              Wholesale pricing for our complete range of organic African food products.
              Perfect for retailers and bulk buyers.
            </p>

            <div className="mt-8 inline-flex items-center bg-honey-50 border border-honey-200 rounded-lg px-6 py-3">
              <Info className="w-5 h-5 text-brown-700 mr-3 flex-shrink-0" aria-hidden="true" />
              <div className="text-left">
                <p className="text-brown-800 font-medium">Wholesale Pricing Information</p>
                <p className="text-brown-600 text-sm">1 Carton = 12 packs | Half Carton = 6 packs</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {organicFoodsPricing.map((category) => (
              <section key={category.category} className="bg-white rounded-2xl shadow-lg overflow-hidden border border-cream-200" aria-labelledby={`cat-${category.category}`}>
                <h3 id={`cat-${category.category}`} className="bg-brown-600 px-6 py-4 text-xl font-bold text-white">
                  {category.category}
                </h3>
                <ul className="p-6 space-y-4">
                  {category.items.map((item) => (
                    <li key={item.name} className="border-b border-cream-200 pb-4 last:border-b-0 last:pb-0">
                      <div className="flex justify-between items-start gap-4 mb-1">
                        <span className="font-semibold text-brown-800">{item.name}</span>
                        <span className="text-brown-900 font-bold text-lg whitespace-nowrap tabular-nums">{item.price}</span>
                      </div>
                      <p className="text-sm text-brown-600">{item.note}</p>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>

          <div className="mt-12 bg-cream-50 rounded-2xl shadow-lg p-8 text-center border border-honey-200">
            <h3 className="text-2xl font-bold text-brown-800 mb-4">Interested in Wholesale Orders?</h3>
            <p className="text-brown-600 mb-6 max-w-2xl mx-auto text-pretty">
              Get the best wholesale rates for bulk purchases. Contact our sales team for custom pricing,
              minimum order quantities, and delivery arrangements.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href={telLink(ALT_PHONE)} className="inline-flex items-center justify-center px-6 py-3 bg-honey-500 text-brown-800 font-semibold rounded-lg hover:bg-honey-600 transition-colors">
                <Phone className="w-5 h-5 mr-2" aria-hidden="true" />
                Call {ALT_PHONE_DISPLAY}
              </a>
              <a href={whatsappLink('Hello Jenyrenfoods, I\'d like to ask about wholesale prices.', ALT_PHONE)} target="_blank" rel="noopener noreferrer" className={whatsappButton}>
                <FaWhatsapp className="w-5 h-5 mr-2" aria-hidden="true" />
                WhatsApp Wholesale
              </a>
              <a href={`mailto:${EMAIL}?subject=${encodeURIComponent('Wholesale inquiry')}`} className="inline-flex items-center justify-center px-6 py-3 bg-brown-600 text-white font-semibold rounded-lg hover:bg-brown-700 transition-colors">
                <Mail className="w-5 h-5 mr-2" aria-hidden="true" />
                Email Inquiry
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section-padding bg-white">
        <div className="container-custom px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-brown-900 mb-4">Pricing FAQs</h2>
            <p className="text-xl text-brown-600">Common questions about our pricing and ordering process.</p>
          </div>

          <div className="max-w-3xl mx-auto space-y-6">
            {faqs.map((faq) => (
              <div key={faq.q} className="bg-cream-100 rounded-xl p-6 border border-cream-200">
                <h3 className="font-semibold text-brown-900 mb-3 text-balance">{faq.q}</h3>
                <p className="text-brown-600 text-pretty">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default PricingPage;
