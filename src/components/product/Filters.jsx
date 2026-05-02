import { useSelector, useDispatch } from 'react-redux';
import { setCategory, setPriceRange, setSortBy } from '@/redux/slices/productSlice';

export default function Filters() {
  const dispatch = useDispatch();
  const { categories, selectedCategory, priceRange, sortBy } = useSelector((s) => s.products);

  return (
    <div className="space-y-6">
      <div>
        <h3 className="font-semibold mb-2 text-sm uppercase tracking-wide">Category</h3>
        <ul className="space-y-1">
          <li>
            <button
              onClick={() => dispatch(setCategory(''))}
              className={`text-sm w-full text-left py-1 px-2 rounded ${!selectedCategory ? 'bg-amazon-yellow text-amazon font-semibold' : 'hover:bg-gray-100 dark:hover:bg-gray-700'}`}
            >
              All
            </button>
          </li>
          {categories.map((c) => (
            <li key={c}>
              <button
                onClick={() => dispatch(setCategory(c))}
                className={`text-sm w-full text-left py-1 px-2 rounded capitalize ${selectedCategory === c ? 'bg-amazon-yellow text-amazon font-semibold' : 'hover:bg-gray-100 dark:hover:bg-gray-700'}`}
              >
                {c}
              </button>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <h3 className="font-semibold mb-2 text-sm uppercase tracking-wide">Price Range</h3>
        <div className="space-y-2">
          <input
            type="range"
            min="0"
            max="1000"
            value={priceRange[1]}
            onChange={(e) => dispatch(setPriceRange([0, Number(e.target.value)]))}
            className="w-full accent-amazon-yellow"
          />
          <p className="text-sm text-gray-600 dark:text-gray-400">Up to ${priceRange[1]}</p>
        </div>
      </div>

      <div>
        <h3 className="font-semibold mb-2 text-sm uppercase tracking-wide">Sort By</h3>
        <select
          value={sortBy}
          onChange={(e) => dispatch(setSortBy(e.target.value))}
          className="input-field text-sm"
        >
          <option value="">Relevance</option>
          <option value="price-asc">Price: Low → High</option>
          <option value="price-desc">Price: High → Low</option>
          <option value="rating">Top Rated</option>
        </select>
      </div>
    </div>
  );
}
