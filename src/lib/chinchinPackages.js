// ChinChin packages, shared by the product page and the pricing page.
// Piece counts are intentionally omitted until they are confirmed.
export const chinChinPackages = [
  {
    name: 'Mini Package',
    price: '₦6,500',
    description: 'Perfect for trying our premium ChinChin',
    popular: false,
  },
  {
    name: 'Medium Package',
    price: '₦10,800',
    description: 'Great for families and regular enjoyment',
    popular: true,
  },
  {
    name: 'Large Package',
    price: '₦21,600',
    description: 'Best value for ChinChin lovers',
    popular: false,
  },
  {
    name: 'Family Size Package',
    price: '₦27,000',
    description: 'Perfect for large families and gatherings',
    popular: false,
  },
];

export const chinChinOrderMessage = (pkg) =>
  `Hello Jenyrenfoods, I'd like to order the ChinChin ${pkg.name} (${pkg.price}).`;
