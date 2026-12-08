import { Link } from 'react-router-dom';
import { CheckCircle, Award, Truck, Leaf, Heart, ArrowRight } from 'lucide-react';
import whiteChinChinPicture from '../assets/whitechinchin.jpg?w=320;480;640;800;1000&format=avif;webp;jpg&as=picture';
import AnimatedSection from './AnimatedSection';
import OptimizedPicture from './OptimizedPicture';

const features = [
  {
    icon: CheckCircle,
    title: 'Quality Assurance',
    description: 'Every product undergoes rigorous quality checks to ensure premium standards.',
  },
  {
    icon: Leaf,
    title: '100% Natural',
    description: 'No artificial preservatives, colors, or flavors - just pure, natural goodness.',
  },
  {
    icon: Award,
    title: 'Traditional Methods',
    description: 'Time-honored processing techniques that preserve authentic flavors and nutrients.',
  },
  {
    icon: Truck,
    title: 'Fresh Delivery',
    description: 'Fast and reliable delivery to ensure products reach you in perfect condition.',
  },
];

const stats = [
  { value: '2+', label: 'Years Experience' },
  { value: '500+', label: 'Happy Customers' },
  { value: '100%', label: 'Natural Products' },
  { value: 'Mon–Sat', label: 'Customer Support' },
];

const About = () => {
  return (
    <section id="about" className="section-padding bg-gradient-to-br from-cream-50 to-honey-50 overflow-hidden">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <AnimatedSection>
              <p className="inline-flex items-center px-4 py-2 bg-honey-100 rounded-full text-brown-700 font-medium mb-6">
                <Heart className="w-4 h-4 mr-2" aria-hidden="true" />
                Our Story
              </p>
              <h2 className="text-4xl md:text-5xl font-bold text-brown-900 mb-6 text-balance">
                Preserving Tradition,
                <span className="text-accent block">Nourishing Lives</span>
              </h2>
              <p className="text-lg text-brown-600 mb-8 leading-relaxed text-pretty">
                At Jenyrenfoods, we believe that food is more than sustenance - it&apos;s a connection to our roots,
                our culture, and our community. Since 2023, we&apos;ve been dedicated to bringing you the
                finest African food products, processed with care and love to preserve their natural goodness.
              </p>
            </AnimatedSection>

            <AnimatedSection as="ul" className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
              {features.map(({ icon: Icon, title, description }) => (
                <li key={title} className="flex items-start gap-3">
                  <span className="w-8 h-8 bg-honey-500 rounded-full flex items-center justify-center flex-shrink-0 text-brown-800" aria-hidden="true">
                    <Icon className="w-5 h-5" />
                  </span>
                  <div>
                    <h3 className="font-semibold text-brown-900 mb-1">{title}</h3>
                    <p className="text-brown-600 text-sm text-pretty">{description}</p>
                  </div>
                </li>
              ))}
            </AnimatedSection>

            <Link to="/contact" className="btn-primary inline-flex items-center group">
              Get in Touch
              <ArrowRight className="w-4 h-4 ml-2 transition-transform motion-safe:group-hover:translate-x-1" aria-hidden="true" />
            </Link>
          </div>

          <AnimatedSection className="relative">
            <div className="rounded-3xl overflow-hidden shadow-2xl">
              <OptimizedPicture
                picture={whiteChinChinPicture}
                alt="Jenyrenfoods ChinChin"
                sizes="(min-width: 1280px) 608px, (min-width: 1024px) calc((100vw - 8rem) / 2), (min-width: 640px) calc(100vw - 3rem), calc(100vw - 2rem)"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Below the image on small screens; overlapping its corner from lg up */}
            <dl className="relative mt-6 lg:absolute lg:mt-0 lg:-bottom-8 lg:-left-8 bg-white rounded-2xl shadow-xl p-6 grid grid-cols-2 gap-4">
              {stats.map((stat) => (
                <div key={stat.label} className="text-center flex flex-col-reverse">
                  <dt className="text-sm text-brown-600">{stat.label}</dt>
                  <dd className="text-2xl font-bold text-honey-900 tabular-nums">{stat.value}</dd>
                </div>
              ))}
            </dl>

            <div className="absolute -top-4 -right-4 w-24 h-24 bg-honey-200 rounded-full opacity-50 blur-2xl" aria-hidden="true" />
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
};

export default About;
