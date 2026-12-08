/**
 * Scroll reveal with no JavaScript.
 *
 * Content is fully visible in the prerendered HTML. The `.reveal` class
 * (index.css) adds a scroll-driven fade only in browsers that support
 * `animation-timeline: view()` and only when the visitor has not asked for
 * reduced motion, so it never delays first paint or LCP and costs no
 * main-thread work.
 */
const AnimatedSection = ({ children, className = '', as: Component = 'div' }) => (
  <Component className={`reveal ${className}`}>{children}</Component>
);

export default AnimatedSection;
