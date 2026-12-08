import { useState } from 'react';
import { Star, Truck, Shield, Award, ChefHat, Package, Phone, Mail, Check, Clock, Leaf } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import chinChinImage from '../assets/chinchin.jpg?w=400;640;800;1024;1280;1600;2000&format=avif;webp;jpg&as=picture';
import recipeImage from '../assets/recipe.jpg?w=320;480;640;800;960;1200&format=avif;webp;jpg&as=picture';
import OptimizedPicture from '../components/OptimizedPicture';
import { chinChinPackages, chinChinOrderMessage } from '../lib/chinchinPackages';
import {
  SALES_PHONE_DISPLAY, ALT_PHONE, ALT_PHONE_DISPLAY, EMAIL, telLink, whatsappLink,
} from '../lib/contact';

const features = [
  { icon: ChefHat, text: 'Handcrafted with traditional methods' },
  { icon: Leaf, text: 'Made with premium natural ingredients' },
  { icon: Shield, text: 'Quality tested for freshness' },
  { icon: Award, text: 'Customer favorite for 2+ years' },
];

const included = [
  { icon: Package, text: 'Premium sealed packaging' },
  { icon: Truck, text: 'Free delivery within Asaba' },
  { icon: Clock, text: '2-3 days nationwide delivery' },
  { icon: Shield, text: 'Freshness guarantee' },
];

const nutritionFacts = [
  { label: 'Calories', value: '450 kcal' },
  { label: 'Protein', value: '8g' },
  { label: 'Carbohydrates', value: '65g' },
  { label: 'Fat', value: '18g' },
  { label: 'Fiber', value: '3g' },
  { label: 'Sodium', value: '120mg' },
];

const ingredients = [
  'Premium wheat flour',
  'Fresh eggs',
  'Pure butter/margarine',
  'Granulated sugar',
  'Powdered milk',
  'Baking powder',
  'Fresh nutmeg',
  'Salt',
  'Vegetable oil for frying',
];

const steps = [
  {
    title: 'Premium Ingredient Selection',
    description: 'We carefully select the finest wheat flour and natural ingredients for optimal taste and quality.',
  },
  {
    title: 'Traditional Hand Mixing',
    description: 'Our experienced artisans hand-mix the dough using time-honored techniques passed down through generations.',
  },
  {
    title: 'Perfect Cutting & Shaping',
    description: 'Each piece is carefully cut and shaped to ensure uniform cooking and that signature ChinChin texture.',
  },
  {
    title: 'Golden Frying Process',
    description: 'Fried to golden perfection in premium vegetable oil at precisely controlled temperatures for optimal crunch.',
  },
];

const heroImageSizes = '(min-width: 1280px) 616px, (min-width: 1024px) calc((100vw - 7rem) / 2), (min-width: 640px) calc(100vw - 3rem), calc(100vw - 2rem)';
const ingredientImageSizes = '(min-width: 1280px) 584px, (min-width: 1024px) calc((100vw - 11rem) / 2), (min-width: 640px) calc(100vw - 6rem), calc(100vw - 4rem)';

const ChinChinPage = () => {
  const [selectedName, setSelectedName] = useState('Medium Package');
  const selected = chinChinPackages.find((p) => p.name === selectedName) ?? chinChinPackages[0];

  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="bg-warm-gradient py-8 md:py-16">
        <div className="container-custom px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="inline-flex items-center px-4 py-2 bg-honey-100 rounded-full text-brown-700 font-medium mb-6 border border-honey-200">
                <Star className="w-4 h-4 mr-2 text-brown-700" aria-hidden="true" />
                Customer Favorite
              </p>

              <h1 className="text-4xl md:text-6xl font-bold text-brown-800 mb-6 leading-tight">
                Premium <span className="text-accent block">ChinChin</span>
              </h1>

              <p className="text-xl text-brown-600 mb-8 leading-relaxed text-pretty">
                Experience the authentic taste of West Africa with our signature ChinChin.
                Handcrafted using traditional methods and premium ingredients for that perfect
                golden crunch in every bite.
              </p>

              <ul className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                {features.map(({ icon: Icon, text }) => (
                  <li key={text} className="flex flex-col items-center text-center p-3 bg-cream-50 rounded-lg shadow-sm border border-cream-200">
                    <span className="w-8 h-8 bg-honey-100 rounded-full flex items-center justify-center text-brown-700 mb-2" aria-hidden="true">
                      <Icon className="w-5 h-5" />
                    </span>
                    <span className="text-xs text-brown-600">{text}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="relative rounded-3xl overflow-hidden shadow-2xl">
              <OptimizedPicture
                picture={chinChinImage}
                alt="Premium ChinChin"
                sizes={heroImageSizes}
                className="w-full h-96 object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Ordering */}
      <section className="section-padding bg-cream-50" aria-labelledby="order-heading">
        <div className="container-custom px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto bg-honey-50 rounded-3xl p-6 sm:p-8 md:p-12 border border-honey-200">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div>
                <h2 id="order-heading" className="text-3xl font-bold text-brown-800 mb-2">Choose Your Package</h2>
                <p className="text-sm text-brown-600 mb-6">Pick a package, then send your order on WhatsApp.</p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6" role="group" aria-label="ChinChin packages">
                  {chinChinPackages.map((pkg) => {
                    const isSelected = pkg.name === selected.name;
                    return (
                      <button
                        type="button"
                        key={pkg.name}
                        onClick={() => setSelectedName(pkg.name)}
                        aria-pressed={isSelected}
                        className={`relative p-4 rounded-xl border-2 transition-colors text-left ${
                          isSelected
                            ? 'border-honey-500 bg-honey-100'
                            : 'border-cream-300 bg-cream-50 hover:border-honey-300'
                        }`}
                      >
                        {pkg.popular && (
                          <span className="absolute -top-2.5 left-4 bg-honey-500 text-brown-800 text-xs font-semibold px-3 py-0.5 rounded-full">
                            Most Popular
                          </span>
                        )}
                        <span className="block pt-2">
                          <span className="flex items-center justify-between gap-2 font-bold text-brown-800 mb-1">
                            {pkg.name}
                            {isSelected && <Check className="w-4 h-4 text-brown-800 flex-shrink-0" aria-hidden="true" />}
                          </span>
                          <span className="block text-brown-900 font-bold text-lg tabular-nums">{pkg.price}</span>
                          <span className="block text-xs text-brown-600 mt-1">{pkg.description}</span>
                        </span>
                      </button>
                    );
                  })}
                </div>

                <div className="space-y-3">
                  <a
                    href={whatsappLink(chinChinOrderMessage(selected))}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary w-full inline-flex items-center justify-center text-center"
                  >
                    <FaWhatsapp className="w-5 h-5 mr-2 flex-shrink-0" aria-hidden="true" />
                    Order {selected.name} on WhatsApp
                  </a>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <a href={telLink()} className="btn-secondary inline-flex items-center justify-center py-3">
                      <Phone className="w-5 h-5 mr-2" aria-hidden="true" />
                      Call {SALES_PHONE_DISPLAY}
                    </a>
                    <a href={`mailto:${EMAIL}?subject=${encodeURIComponent('ChinChin bulk order')}`} className="btn-secondary inline-flex items-center justify-center py-3">
                      <Mail className="w-5 h-5 mr-2" aria-hidden="true" />
                      Email for Bulk Orders
                    </a>
                  </div>
                  <p className="text-sm text-brown-600 text-center">
                    Alternative line:{' '}
                    <a href={telLink(ALT_PHONE)} className="font-semibold text-brown-800 underline decoration-honey-500 decoration-2 underline-offset-4 hover:text-brown-900">
                      {ALT_PHONE_DISPLAY}
                    </a>
                  </p>
                </div>
              </div>

              <div>
                <h3 className="text-xl font-semibold text-brown-800 mb-4">What&apos;s Included</h3>
                <ul className="space-y-3 mb-8">
                  {included.map(({ icon: Icon, text }) => (
                    <li key={text} className="flex items-center gap-3">
                      <Icon className="w-5 h-5 text-brown-700 flex-shrink-0" aria-hidden="true" />
                      <span className="text-brown-700">{text}</span>
                    </li>
                  ))}
                </ul>

                <h3 className="font-semibold text-brown-800 mb-3 pt-6 border-t border-honey-200">Nutrition Facts (per 100g)</h3>
                <dl className="grid grid-cols-2 gap-x-6 gap-y-2 text-sm">
                  {nutritionFacts.map((fact) => (
                    <div key={fact.label} className="flex justify-between gap-2">
                      <dt className="text-brown-600">{fact.label}</dt>
                      <dd className="font-medium text-brown-800 tabular-nums">{fact.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How it's made */}
      <section className="section-padding bg-cream-100">
        <div className="container-custom px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-brown-800 mb-4">
              Crafted with <span className="text-accent">Tradition</span>
            </h2>
            <p className="text-xl text-brown-600 max-w-3xl mx-auto text-pretty">
              Every piece of our ChinChin is made using time-honored techniques that have been
              perfected over generations, ensuring authentic taste and superior quality.
            </p>
          </div>

          <ol className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <li key={step.title} className="text-center">
                <span className="w-16 h-16 bg-honey-500 rounded-full flex items-center justify-center text-brown-800 text-2xl font-bold mx-auto mb-4" aria-hidden="true">
                  {index + 1}
                </span>
                <h3 className="text-xl font-semibold text-brown-800 mb-3">{step.title}</h3>
                <p className="text-brown-600 text-pretty">{step.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Ingredients */}
      <section className="section-padding bg-white">
        <div className="container-custom px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-brown-800 mb-6">
                Pure, Natural <span className="text-accent">Ingredients</span>
              </h2>
              <p className="text-xl text-brown-600 mb-8 text-pretty">
                We believe in transparency. That&apos;s why we use only the finest,
                natural ingredients with no artificial preservatives or additives.
              </p>
              <ul className="space-y-3">
                {ingredients.map((ingredient) => (
                  <li key={ingredient} className="flex items-center gap-3">
                    <Check className="w-5 h-5 text-forest-700 flex-shrink-0" aria-hidden="true" />
                    <span className="text-brown-700">{ingredient}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-3xl overflow-hidden shadow-xl">
              <OptimizedPicture
                picture={recipeImage}
                alt="ChinChin ingredients: wheat flour, eggs, butter and spices"
                sizes={ingredientImageSizes}
                className="w-full h-96 object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-gradient-to-br from-brown-500 to-brown-700 text-white">
        <div className="container-custom px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">
            Ready to Experience Premium ChinChin?
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto text-cream-100 text-pretty">
            Join 500+ customers who trust Jenyrenfoods for authentic,
            high-quality African snacks delivered fresh to your door.
          </p>
          <div className="flex flex-col sm:flex-row flex-wrap gap-4 justify-center">
            <a href={whatsappLink('Hello Jenyrenfoods, I\'d like to order ChinChin.')} target="_blank" rel="noopener noreferrer" className="bg-forest-700 text-white px-6 py-3 rounded-lg font-semibold hover:bg-forest-800 transition-colors inline-flex items-center justify-center shadow-lg">
              <FaWhatsapp className="w-5 h-5 mr-2" aria-hidden="true" />
              Order on WhatsApp
            </a>
            <a href={telLink()} className="bg-cream-50 text-brown-700 px-6 py-3 rounded-lg font-medium hover:bg-white hover:text-brown-800 transition-colors inline-flex items-center justify-center shadow-lg">
              <Phone className="w-5 h-5 mr-2" aria-hidden="true" />
              Call {SALES_PHONE_DISPLAY}
            </a>
            <a href={`mailto:${EMAIL}?subject=${encodeURIComponent('ChinChin order')}`} className="border-2 border-cream-100 text-cream-50 px-6 py-3 rounded-lg font-medium hover:bg-cream-50 hover:text-brown-700 transition-colors inline-flex items-center justify-center">
              <Mail className="w-5 h-5 mr-2" aria-hidden="true" />
              Email for ChinChin Orders
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ChinChinPage;
