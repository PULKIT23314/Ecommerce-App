import { useDispatch } from 'react-redux';
import { setCurrentPage } from '@/redux/slices/productSlice';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function Pagination({ currentPage, totalPages }) {
  const dispatch = useDispatch();
  if (totalPages <= 1) return null;

  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <div className="flex items-center justify-center gap-2 py-8">
      <button
        disabled={currentPage === 1}
        onClick={() => dispatch(setCurrentPage(currentPage - 1))}
        className="p-2 rounded-lg border border-gray-300 dark:border-gray-600 disabled:opacity-40 hover:bg-gray-100 dark:hover:bg-gray-700"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>
      {pages.map((p) => (
        <button
          key={p}
          onClick={() => dispatch(setCurrentPage(p))}
          className={`w-10 h-10 rounded-lg text-sm font-medium ${p === currentPage ? 'bg-amazon-yellow text-amazon' : 'border border-gray-300 dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-700'}`}
        >
          {p}
        </button>
      ))}
      <button
        disabled={currentPage === totalPages}
        onClick={() => dispatch(setCurrentPage(currentPage + 1))}
        className="p-2 rounded-lg border border-gray-300 dark:border-gray-600 disabled:opacity-40 hover:bg-gray-100 dark:hover:bg-gray-700"
      >
        <ChevronRight className="w-5 h-5" />
      </button>
    </div>
  );
}
