export const metadata = {
  title: 'Shop Premium Coffee | Lyceum Roastery',
  description: 'Discover our premium range of packaged coffee beans, carefully selected and roasted.',
  openGraph: {
    title: 'Shop Premium Coffee | Lyceum Roastery',
    description: 'Discover our premium range of packaged coffee beans, carefully selected and roasted.',
    url: '/shop',
    images: [
      {
        url: '/assets/logo.jpg',
        width: 800,
        height: 800,
        alt: 'Lyceum Roastery Coffee Shop',
      },
    ],
  },
};

export default function ShopLayout({ children }) {
  return <>{children}</>;
}
