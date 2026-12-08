import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import chinChinImage from '../assets/chinchin.jpg?w=400;640;800;1024;1280;1600;2000&format=avif;webp;jpg&as=picture';
import plantainFlourImage from '../assets/plantainFlour.jpg?w=320;480;640;800;960;1200&format=avif;webp;jpg&as=picture';
import beansFlourImage from '../assets/beansFlour.jpg?w=240;320;480;605&format=avif;webp;jpg&as=picture';
import soybeanPowderImage from '../assets/soybeanPowder.jpg?w=320;480;640;800;960;1200&format=avif;webp;jpg&as=picture';
import tigernutPowderImage from '../assets/tigernutPowder.jpg?w=320;480;640;800;960;1200&format=avif;webp;jpg&as=picture';
import AnimatedSection from './AnimatedSection';
import OptimizedPicture from './OptimizedPicture';

const products = [
  {
    id: 'chinchin',
    name: 'ChinChin',
    tagline: 'Crispy Traditional Delight',
    description: 'Our signature ChinChin is a beloved West African snack, expertly crafted with premium ingredients for that perfect crunch and authentic taste.',
    image: chinChinImage,
    benefits: ['Rich in carbohydrates', 'Perfect snack', 'Traditional recipe'],
  },
  {
    id: 'plantain-flour',
    name: 'Plantain Flour',
    tagline: 'Nature\'s Nutritious Flour',
    description: 'Made from carefully selected green plantains, our flour is a healthy gluten-free alternative packed with essential nutrients.',
    image: plantainFlourImage,
    benefits: ['Gluten-free', 'High in fiber', 'Rich in potassium'],
  },
  {
    id: 'beans-flour',
    name: 'Beans Flour',
    tagline: 'Protein-Rich Superfood',
    description: 'Our beans flour is a powerhouse of plant-based protein, perfect for making traditional dishes like moi-moi and akara.',
    image: beansFlourImage,
    benefits: ['High protein', 'Fiber-rich', 'Low glycemic index'],
  },
  {
    id: 'soybean-powder',
    name: 'Soybean Powder',
    tagline: 'Complete Protein Source',
    description: 'Premium soybean powder that provides all essential amino acids, perfect for boosting the nutritional value of your meals.',
    image: soybeanPowderImage,
    benefits: ['Complete protein', 'Heart healthy', 'Versatile use'],
  },
  {
    id: 'tigernut-powder',
    name: 'Tigernut Powder',
    tagline: 'Ancient Superfood',
    description: 'Ground from premium tigernuts, this powder is naturally sweet and packed with fiber, making it perfect for healthy beverages and snacks.',
    image: tigernutPowderImage,
    benefits: ['Naturally sweet', 'High in fiber', 'Dairy-free'],
  },
];

const featuredProductSizes = '(min-width: 1280px) 1280px, (min-width: 1024px) calc(100vw - 4rem), (min-width: 640px) calc(100vw - 3rem), calc(100vw - 2rem)';
const standardProductSizes = '(min-width: 1280px) 624px, (min-width: 1024px) calc((100vw - 6rem) / 2), (min-width: 640px) calc(100vw - 3rem), calc(100vw - 2rem)';

const ProductsGrid = () => {
  return (
    <section className="section-padding bg-cream-100">
      <div className="container-custom">
        <AnimatedSection className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-brown-800 mb-4 text-balance">
            Our Premium <span className="text-accent">Products</span>
          </h2>
          <p className="text-xl text-brown-600 max-w-3xl mx-auto text-pretty">
            Discover our carefully curated selection of traditional African food products,
            each one crafted with love and processed to maintain their natural goodness.
          </p>
        </AnimatedSection>

        <ul className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          {products.map((product, index) => (
            <AnimatedSection as="li" key={product.id} className={index === 0 ? 'lg:col-span-2' : ''}>
              <article className="card card-interactive group relative h-full">
                <div className={`relative h-64 ${index === 0 ? 'lg:h-80' : ''} overflow-hidden`}>
                  <OptimizedPicture
                    picture={product.image}
                    alt={product.name}
                    sizes={index === 0 ? featuredProductSizes : standardProductSizes}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out motion-safe:group-hover:scale-105"
                  />
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/75 to-transparent p-6">
                    <h3 className="text-2xl font-bold text-white">{product.name}</h3>
                    <p className="text-white">{product.tagline}</p>
                  </div>
                </div>

                <div className="p-6">
                  <p className="text-brown-600 mb-4 leading-relaxed text-pretty">{product.description}</p>

                  <ul className="flex flex-wrap gap-2 mb-4" aria-label={`${product.name} benefits`}>
                    {product.benefits.map((benefit) => (
                      <li
                        key={benefit}
                        className="px-3 py-1 bg-honey-100 text-brown-700 rounded-full text-sm font-medium border border-honey-200"
                      >
                        {benefit}
                      </li>
                    ))}
                  </ul>

                  {/* The ::after overlay stretches this link over the whole card */}
                  <Link
                    to={`/products/${product.id}`}
                    className="inline-flex items-center font-semibold text-brown-800 underline decoration-honey-500 decoration-2 underline-offset-4 hover:text-brown-900 hover:decoration-honey-700 after:absolute after:inset-0 after:rounded-2xl after:content-['']"
                  >
                    Learn more about {product.name}
                    <ArrowRight className="w-4 h-4 ml-1 transition-transform motion-safe:group-hover:translate-x-1" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            </AnimatedSection>
          ))}
        </ul>

        <AnimatedSection className="text-center">
          <div className="bg-honey-50 rounded-3xl p-8 md:p-12 border border-honey-200">
            <h2 className="text-3xl md:text-4xl font-bold text-brown-800 mb-4 text-balance">
              Ready to Experience Premium Quality?
            </h2>
            <p className="text-xl text-brown-600 mb-8 max-w-2xl mx-auto text-pretty">
              Join 500+ customers who trust Jenyrenfoods for their authentic African food needs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/products" className="btn-primary inline-flex items-center justify-center group">
                View All Products
                <ArrowRight className="w-4 h-4 ml-2 transition-transform motion-safe:group-hover:translate-x-1" aria-hidden="true" />
              </Link>
              <Link to="/pricing" className="btn-secondary inline-flex items-center justify-center">
                Get Price List
              </Link>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default ProductsGrid;
