import { Star, Quote, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import AnimatedSection from './AnimatedSection';

const testimonials = [
  {
    name: 'Amara Okafor',
    role: 'Home Chef',
    text: 'Jenyrenfoods has transformed my cooking! Their plantain flour is incredibly fresh and makes the most delicious fufu. The quality is consistently excellent.',
    rating: 5,
  },
  {
    name: 'Kemi Adeleke',
    role: 'Restaurant Owner',
    text: 'As a restaurant owner, I need reliable suppliers. Jenyrenfoods delivers premium quality products on time, every time. Their beans flour is exceptional.',
    rating: 5,
  },
  {
    name: 'David Ibeabuchi',
    role: 'Fitness Enthusiast',
    text: 'The soybean powder is perfect for my protein needs. It\'s pure, natural, and mixes well with my smoothies. Great for maintaining a healthy lifestyle.',
    rating: 5,
  },
];

const initials = (name) => name.split(' ').map((n) => n[0]).join('');

const Testimonials = () => {
  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <AnimatedSection className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-brown-900 mb-4 text-balance">
            What Our <span className="text-accent">Customers Say</span>
          </h2>
          <p className="text-xl text-brown-600 max-w-3xl mx-auto text-pretty">
            Don&apos;t just take our word for it. Here&apos;s what our satisfied customers have to say about our products.
          </p>
        </AnimatedSection>

        <ul className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <li key={testimonial.name}>
              <AnimatedSection as="figure" className="card overflow-visible p-6 pt-8 relative h-full flex flex-col">
                <span
                  className="absolute -top-3 -left-3 w-8 h-8 bg-honey-500 rounded-full flex items-center justify-center shadow-md"
                  aria-hidden="true"
                >
                  <Quote className="w-4 h-4 text-brown-800" />
                </span>

                <div className="flex items-center gap-1 mb-4" role="img" aria-label={`Rated ${testimonial.rating} out of 5`}>
                  {Array.from({ length: testimonial.rating }, (_, i) => (
                    <Star key={i} className="w-5 h-5 fill-honey-400 text-honey-400" aria-hidden="true" />
                  ))}
                </div>

                <blockquote className="text-brown-600 mb-6 leading-relaxed text-pretty">
                  <p>&ldquo;{testimonial.text}&rdquo;</p>
                </blockquote>

                <figcaption className="flex items-center gap-3 mt-auto">
                  <span className="w-10 h-10 rounded-full bg-honey-100 flex items-center justify-center text-brown-700 font-semibold text-sm" aria-hidden="true">
                    {initials(testimonial.name)}
                  </span>
                  <span>
                    <span className="block font-semibold text-brown-900">{testimonial.name}</span>
                    <span className="block text-sm text-brown-600">{testimonial.role}</span>
                  </span>
                </figcaption>
              </AnimatedSection>
            </li>
          ))}
        </ul>

        <AnimatedSection className="text-center mt-12">
          <p className="text-lg text-brown-600 mb-6">
            Need premium products at competitive prices for your home or business?
          </p>
          <Link to="/pricing" className="btn-primary group inline-flex items-center">
            Get Pricing
            <ArrowRight className="w-4 h-4 ml-2 transition-transform motion-safe:group-hover:translate-x-1" aria-hidden="true" />
          </Link>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default Testimonials;
