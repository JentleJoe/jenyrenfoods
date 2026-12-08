import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import chinChinImage from '../assets/chinchin.jpg?w=400;640;800;1024;1280;1600;2000&format=avif;webp;jpg&as=picture';
import plantainFlourImage from '../assets/plantainFlour.jpg?w=320;480;640;800;960;1200&format=avif;webp;jpg&as=picture';
import beansFlourV2 from '../assets/beansFlourV2.jpg?w=320;480;640;800;960;1200&format=avif;webp;jpg&as=picture';
import soybeanPowderImage from '../assets/soybeanPowder.jpg?w=320;480;640;800;960;1200&format=avif;webp;jpg&as=picture';
import tigernutPowderImage from '../assets/tigernutPowder.jpg?w=320;480;640;800;960;1200&format=avif;webp;jpg&as=picture';
import OptimizedPicture from '../components/OptimizedPicture';
import AnimatedSection from '../components/AnimatedSection';
import { whatsappLink } from '../lib/contact';

const productDetails = [
  {
    id: 'chinchin',
    name: 'ChinChin',
    description: 'Our signature ChinChin is a beloved West African snack, expertly crafted with premium ingredients for that perfect crunch and authentic taste.',
    ingredients: ['Premium wheat flour', 'Fresh eggs', 'Pure butter/margarine', 'Granulated sugar', 'Powdered milk', 'Baking powder', 'Vegetable oil'],
    nutritionFacts: { calories: '450 kcal', protein: '8g', carbs: '65g', fat: '18g' },
    image: chinChinImage,
  },
  {
    id: 'plantain-flour',
    name: 'Plantain Flour',
    description: 'Made from carefully selected green plantains, our flour is a healthy gluten-free alternative packed with essential nutrients.',
    ingredients: ['100% Green plantains'],
    nutritionFacts: { calories: '350 kcal', protein: '4g', carbs: '85g', fat: '1g' },
    image: plantainFlourImage,
  },
  {
    id: 'beans-flour',
    name: 'Beans Flour',
    description: 'Our beans flour is a powerhouse of plant-based protein, perfect for making traditional dishes like moi-moi and akara.',
    ingredients: ['100% Black-eyed beans', 'Natural processing'],
    nutritionFacts: { calories: '380 kcal', protein: '24g', carbs: '58g', fat: '2g' },
    image: beansFlourV2,
  },
  {
    id: 'soybean-powder',
    name: 'Soybean Powder',
    description: 'Premium soybean powder that provides all essential amino acids, perfect for boosting the nutritional value of your meals.',
    ingredients: ['100% Soybeans', 'No additives', 'Non-GMO'],
    nutritionFacts: { calories: '420 kcal', protein: '36g', carbs: '30g', fat: '20g' },
    image: soybeanPowderImage,
  },
  {
    id: 'tigernut-powder',
    name: 'Tigernut Powder',
    description: 'Ground from premium tigernuts, this powder is naturally sweet and packed with fiber, making it perfect for healthy beverages and snacks.',
    ingredients: ['100% Tiger nuts', 'Naturally dried', 'Finely ground'],
    nutritionFacts: { calories: '340 kcal', protein: '7g', carbs: '65g', fat: '9g' },
    image: tigernutPowderImage,
  },
];

const productDetailImageSizes = '(min-width: 1280px) 600px, (min-width: 1024px) calc((100vw - 4rem) / 2), (min-width: 640px) calc(100vw - 3rem), calc(100vw - 2rem)';

const ProductsPage = () => {
  return (
    <div className="pt-20">
      <section className="bg-warm-gradient py-8 md:py-16">
        <div className="container-custom px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-brown-900 mb-6">
            Our <span className="text-accent">Products</span>
          </h1>
          <p className="text-xl text-brown-600 max-w-3xl mx-auto text-pretty">
            Discover our complete range of premium African food products,
            each crafted with care to bring you authentic flavors and exceptional nutrition.
          </p>
        </div>
      </section>

      <section className="section-padding bg-cream-100">
        <div className="container-custom">
          <ul className="space-y-12">
            {productDetails.map((product, index) => (
              <li key={product.id}>
                <AnimatedSection as="article" className="bg-cream-50 rounded-3xl shadow-lg overflow-hidden border border-cream-300">
                  <div className="grid grid-cols-1 lg:grid-cols-2">
                    <div className="relative h-64 lg:h-full lg:min-h-[22rem]">
                      <OptimizedPicture
                        picture={product.image}
                        alt={product.name}
                        sizes={productDetailImageSizes}
                        className="absolute inset-0 w-full h-full object-cover"
                        loading={index === 0 ? 'eager' : 'lazy'}
                        fetchPriority={index === 0 ? 'high' : undefined}
                      />
                    </div>

                    <div className="p-6 sm:p-8">
                      <h2 className="text-2xl md:text-3xl font-bold text-brown-900 mb-4">{product.name}</h2>
                      <p className="text-brown-600 mb-6 text-pretty">{product.description}</p>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        <div>
                          <h3 className="font-semibold text-brown-900 mb-2">Ingredients</h3>
                          <ul className="text-sm text-brown-600 space-y-1 list-disc pl-5 marker:text-honey-600">
                            {product.ingredients.map((ingredient) => (
                              <li key={ingredient}>{ingredient}</li>
                            ))}
                          </ul>
                        </div>

                        <div>
                          <h3 className="font-semibold text-brown-900 mb-2">Nutrition (per 100g)</h3>
                          <dl className="text-sm space-y-1">
                            {[
                              ['Calories', product.nutritionFacts.calories],
                              ['Protein', product.nutritionFacts.protein],
                              ['Carbs', product.nutritionFacts.carbs],
                              ['Fat', product.nutritionFacts.fat],
                            ].map(([label, value]) => (
                              <div key={label} className="flex justify-between gap-4 max-w-[14rem]">
                                <dt className="text-brown-600">{label}</dt>
                                <dd className="font-medium text-brown-800 tabular-nums">{value}</dd>
                              </div>
                            ))}
                          </dl>
                        </div>
                      </div>

                      <div className="mt-8 flex flex-col sm:flex-row gap-3">
                        <a
                          href={whatsappLink(`Hello Jenyrenfoods, I'd like the price of ${product.name}.`)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-primary inline-flex items-center justify-center"
                        >
                          <FaWhatsapp className="w-5 h-5 mr-2" aria-hidden="true" />
                          Ask for Pricing
                        </a>
                        <Link
                          to={`/products/${product.id}`}
                          className="btn-secondary inline-flex items-center justify-center group"
                        >
                          {product.name} details
                          <ArrowRight className="w-4 h-4 ml-2 transition-transform motion-safe:group-hover:translate-x-1" aria-hidden="true" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </AnimatedSection>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
};

export default ProductsPage;
