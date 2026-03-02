export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  image: string;
  author: string;
  date: string;
  category: string;
  readTime: string;
}

export const blogPosts: BlogPost[] = [
  {
    id: 'blog-1',
    title: 'The Timeless Beauty of Ceylon Sapphires',
    excerpt: 'Discover why Ceylon sapphires from Sri Lanka are considered among the world\'s finest gemstones.',
    content: 'Ceylon sapphires have captivated jewelry enthusiasts for centuries with their exceptional color and clarity. Mined from the gem-rich island of Sri Lanka, these precious stones possess a unique brilliance that sets them apart from sapphires found elsewhere in the world...',
    image: 'https://images.unsplash.com/photo-1767921804162-9c55a278768d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzYXBwaGlyZSUyMG5lY2tsYWNlJTIwbHV4dXJ5JTIwamV3ZWxyeXxlbnwxfHx8fDE3Njk3NDExNTh8MA&ixlib=rb-4.1.0&q=80&w=1080',
    author: 'Chrish Royal Team',
    date: '2024-03-01',
    category: 'Gemstones',
    readTime: '5 min read',
  },
  {
    id: 'blog-2',
    title: 'Caring for Your Fine Jewelry',
    excerpt: 'Essential tips and techniques to maintain the beauty and longevity of your precious jewelry pieces.',
    content: 'Proper care and maintenance are crucial for preserving the beauty and value of your fine jewelry. Whether you own diamond rings, sapphire necklaces, or precious gemstone earrings, following the right care routine will ensure your pieces remain stunning for generations...',
    image: 'https://images.unsplash.com/photo-1625516152414-8f33eef3d660?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBzYXBwaGlyZSUyMGVhcnJpbmdzfGVufDF8fHx8MTc2OTYwNDAyOHww&ixlib=rb-4.1.0&q=80&w=1080',
    author: 'Chrish Royal Team',
    date: '2024-02-28',
    category: 'Care & Maintenance',
    readTime: '7 min read',
  },
];
