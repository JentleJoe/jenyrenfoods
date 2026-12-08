import { useState, useEffect } from 'react';
import { ArrowUp } from 'lucide-react';

const BackToTop = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => setIsVisible(window.scrollY > 400);
    toggleVisibility();
    window.addEventListener('scroll', toggleVisibility, { passive: true });
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  const scrollToTop = () => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
    document.getElementById('main')?.focus({ preventScroll: true });
  };

  return (
    <button
      type="button"
      onClick={scrollToTop}
      aria-label="Back to top"
      tabIndex={isVisible ? 0 : -1}
      aria-hidden={!isVisible}
      className={`group fixed bottom-6 right-6 sm:bottom-8 sm:right-8 z-40 w-12 h-12 rounded-full
        bg-honey-500 text-brown-800 shadow-lg hover:shadow-xl hover:bg-honey-600
        flex items-center justify-center
        transition-[opacity,transform,visibility,background-color,box-shadow] duration-300 ease-out
        ${isVisible ? 'visible opacity-100 translate-y-0' : 'invisible opacity-0 translate-y-4'}`}
    >
      <ArrowUp className="w-5 h-5 transition-transform duration-200 motion-safe:group-hover:-translate-y-0.5" aria-hidden="true" />
    </button>
  );
};

export default BackToTop;
