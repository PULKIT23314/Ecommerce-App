import { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { getProducts } from '@/redux/slices/productSlice';
import useFilteredProducts from '@/hooks/useFilteredProducts';
import ProductGrid from '@/components/product/ProductGrid';
import Filters from '@/components/product/Filters';
import Pagination from '@/components/product/Pagination';
import Loader from '@/components/common/Loader';
import ErrorMessage from '@/components/common/ErrorMessage';
import { SlidersHorizontal, X } from 'lucide-react';

export default function Home() {
  const dispatch = useDispatch();
  const { status, error } = useSelector((s) => s.products);
  const { filtered, totalPages, totalItems, currentPage } = useFilteredProducts();
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => { dispatch(getProducts()); }, [dispatch]);

  if (status === 'loading') return <Loader />;
  if (status === 'failed') return <ErrorMessage message={error} onRetry={() => dispatch(getProducts())} />;

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-xl font-bold">{totalItems} results</h1>
        <button onClick={() => setShowFilters(!showFilters)} className="md:hidden btn-secondary flex items-center gap-2 text-sm">
          {showFilters ? <X className="w-4 h-4" /> : <SlidersHorizontal className="w-4 h-4" />} Filters
        </button>
      </div>
      <div className="flex gap-6">
        <aside className={`${showFilters ? 'block' : 'hidden'} md:block w-full md:w-56 shrink-0`}>
          <div className="card p-4 sticky top-20">
            <Filters />
          </div>
        </aside>
        <div className="flex-1">
          <ProductGrid products={filtered} />
          <Pagination currentPage={currentPage} totalPages={totalPages} />
        </div>
      </div>
    </div>
  );
}
