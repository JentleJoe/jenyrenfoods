// Per-route <title>, description and canonical path.
// Used by the prerender script (static HTML) and by the client on navigation.
export const SITE_URL = 'https://jenyrenfoods.com';

const product = (name, blurb) => ({
  title: `${name} | Jenyrenfoods`,
  description: `${blurb} Order ${name} from Jenyrenfoods in Asaba, Delta State, by WhatsApp or phone.`,
});

export const routeMeta = {
  '/': {
    title: 'Jenyrenfoods - Premium African Food Products | ChinChin, Plantain Flour & More',
    description:
      'Discover authentic African food products including premium ChinChin, Plantain Flour, Beans Flour, Soybean Powder, and Tigernut Powder. 100% natural ingredients, traditional methods, and exceptional quality. Order online with delivery across Nigeria.',
  },
  '/products': {
    title: 'Our Products | Jenyrenfoods',
    description:
      'ChinChin, Plantain Flour, Beans Flour, Soybean Powder and Tigernut Powder: ingredients, nutrition facts and how to order from Jenyrenfoods.',
  },
  '/products/chinchin': product(
    'Premium ChinChin',
    'Handcrafted West African ChinChin made with traditional methods and premium ingredients, in four package sizes.'
  ),
  '/products/plantain-flour': product(
    'Plantain Flour',
    'Gluten-free flour made from carefully selected green plantains.'
  ),
  '/products/beans-flour': product(
    'Beans Flour',
    'Protein-rich beans flour for moi-moi, akara and other traditional dishes.'
  ),
  '/products/soybean-powder': product(
    'Soybean Powder',
    'Soybean powder with all essential amino acids, for boosting the nutrition of everyday meals.'
  ),
  '/products/tigernut-powder': product(
    'Tigernut Powder',
    'Naturally sweet, fibre-rich tigernut powder for healthy drinks and snacks.'
  ),
  '/pricing': {
    title: 'Pricing | Jenyrenfoods',
    description:
      'ChinChin package prices and wholesale carton prices for date powder, tiger nut powder, flours and cereals from Jenyrenfoods.',
  },
  '/contact': {
    title: 'Contact | Jenyrenfoods',
    description:
      'Call, WhatsApp or email Jenyrenfoods, or visit us at Tom Adigwe Street Off DLA Road, Asaba, Delta State. Open Monday to Saturday, 9 AM to 7 PM.',
  },
};

export const notFoundMeta = {
  title: 'Page not found | Jenyrenfoods',
  description: 'The page you were looking for does not exist.',
};

export const getRouteMeta = (pathname) => {
  const path = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname;
  const meta = routeMeta[path];
  return meta ? { ...meta, path, found: true } : { ...notFoundMeta, path, found: false };
};
