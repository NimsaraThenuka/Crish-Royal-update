import { useState, useEffect } from 'react';
import { BlogPost, blogPosts as defaultBlogs } from '@/app/data/blogs';

export function useBlogs() {
  const [blogs, setBlogs] = useState<BlogPost[]>(defaultBlogs);

  useEffect(() => {
    const savedBlogs = localStorage.getItem('blogPosts');
    if (savedBlogs) {
      try {
        const parsedBlogs = JSON.parse(savedBlogs);
        setBlogs(parsedBlogs);
      } catch (error) {
        console.error('Error parsing blogs from localStorage:', error);
        setBlogs(defaultBlogs);
      }
    }
  }, []);

  return blogs;
}
