import { useMemo } from 'react';
import { useSelector } from 'react-redux';

export default function useFilteredProducts() {
  const { items, searchQuery, selectedCategory, priceRange, sortBy, currentPage, itemsPerPage } = useSelector((s) => s.products);

  const filtered = useMemo(() => {
    let result = [...items];
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter((p) => p.title.toLowerCase().includes(q) || p.description.toLowerCase().includes(q));
    }
    if (selectedCategory) {
      result = result.filter((p) => p.category === selectedCategory);
    }
    result = result.filter((p) => p.price >= priceRange[0] && p.price <= priceRange[1]);
    if (sortBy === 'price-asc') result.sort((a, b) => a.price - b.price);
    else if (sortBy === 'price-desc') result.sort((a, b) => b.price - a.price);
    else if (sortBy === 'rating') result.sort((a, b) => b.rating.rate - a.rating.rate);
    return result;
  }, [items, searchQuery, selectedCategory, priceRange, sortBy]);

  const totalPages = Math.ceil(filtered.length / itemsPerPage);
  const paginated = filtered.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  return { filtered: paginated, totalPages, totalItems: filtered.length, currentPage };
}
