import { Link } from 'react-router-dom';
import { Home, Package, Phone } from 'lucide-react';

const NotFound = () => {
  return (
    <div className="min-h-screen bg-warm-gradient flex items-center justify-center px-4 pt-28 pb-16">
      <div className="text-center max-w-xl">
        <p className="text-8xl md:text-9xl font-bold text-honey-900 mb-4 tabular-nums" aria-hidden="true">404</p>
        <h1 className="text-3xl md:text-4xl font-bold text-brown-900 mb-4 text-balance">
          Page not found
        </h1>
        <p className="text-xl text-brown-600 mb-8 text-pretty">
          The page you&apos;re looking for doesn&apos;t exist. It may have moved, or the address may be mistyped.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/" className="btn-primary inline-flex items-center justify-center">
            <Home className="w-5 h-5 mr-2" aria-hidden="true" />
            Go to homepage
          </Link>
          <Link to="/products" className="btn-secondary inline-flex items-center justify-center">
            <Package className="w-5 h-5 mr-2" aria-hidden="true" />
            Browse products
          </Link>
        </div>

        <p className="mt-8 text-brown-600">
          Looking for something specific?{' '}
          <Link to="/contact" className="inline-flex items-center gap-1 font-semibold text-brown-800 underline decoration-honey-500 decoration-2 underline-offset-4 hover:text-brown-900">
            <Phone className="w-4 h-4" aria-hidden="true" />
            Contact us
          </Link>
        </p>
      </div>
    </div>
  );
};

export default NotFound;
