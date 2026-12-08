import { ArrowRight, Leaf, Award, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import heroImgPicture from '../assets/heroImg.jpg?w=640;960;1280;1600;1920;2500&format=avif;webp;jpg&as=picture';
import OptimizedPicture from './OptimizedPicture';

const highlights = [
  { icon: Award, iconClass: 'text-brown-800', title: 'Premium Quality', text: 'Carefully selected ingredients' },
  { icon: Leaf, iconClass: 'text-forest-700', title: '100% Natural', text: 'No artificial additives' },
  { icon: Users, iconClass: 'text-brown-800', title: 'Trusted Brand', text: '500+ happy customers' },
];

// The hero is static on purpose: its heading is the LCP element, so it must
// paint with the prerendered HTML rather than wait for an entrance animation.
const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center bg-warm-gradient pt-20 pb-24">
      <div className="absolute inset-0 z-0" aria-hidden="true">
        <OptimizedPicture
          picture={heroImgPicture}
          alt=""
          sizes="100vw"
          className="w-full h-full object-cover opacity-15"
          loading="eager"
          fetchPriority="high"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-brown-700/10 to-honey-600/5"></div>
      </div>

      <div className="relative z-10 container-custom text-center px-6 sm:px-8">
        <div className="max-w-4xl mx-auto">
          <p className="inline-flex items-center px-4 py-2 bg-honey-100 rounded-full text-brown-700 font-medium mb-6 border border-honey-200">
            <Leaf className="w-4 h-4 mr-2 text-forest-700" aria-hidden="true" />
            100% Natural &amp; Organic
          </p>

          <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold text-brown-800 mb-6 leading-tight text-balance">
            Premium
            <span className="text-accent block">African Foods</span>
            for Modern Living
          </h1>

          <p className="text-lg sm:text-xl md:text-2xl text-brown-600 mb-8 max-w-3xl mx-auto leading-relaxed text-pretty">
            Discover the finest selection of traditional African food products,
            carefully processed to preserve their natural goodness and authentic flavors.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12 px-4">
            <Link to="/products" className="btn-primary inline-flex items-center justify-center text-lg px-8 py-4 group">
              Explore Products
              <ArrowRight className="w-5 h-5 ml-2 transition-transform motion-safe:group-hover:translate-x-1" aria-hidden="true" />
            </Link>
            <Link to="/pricing" className="btn-secondary inline-flex items-center justify-center text-lg px-8 py-4">
              Get Price List
            </Link>
          </div>

          <ul className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-3xl mx-auto">
            {highlights.map(({ icon: Icon, iconClass, title, text }) => (
              <li key={title} className="text-center">
                <div className="flex justify-center mb-3">
                  <div className="w-12 h-12 bg-honey-gradient rounded-full flex items-center justify-center shadow-lg" aria-hidden="true">
                    <Icon className={`w-6 h-6 ${iconClass}`} />
                  </div>
                </div>
                <p className="text-2xl font-bold text-brown-800 mb-1">{title}</p>
                <p className="text-brown-600">{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Scroll cue: decorative, animated only when motion is welcome */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2" aria-hidden="true">
        <div className="w-6 h-10 border-2 border-brown-400 rounded-full flex justify-center pt-2">
          <div className="w-1 h-2 bg-brown-400 rounded-full motion-safe:animate-scroll-indicator" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
