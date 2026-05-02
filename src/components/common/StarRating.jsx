import { memo } from 'react';
import { Star, StarHalf } from 'lucide-react';
import { getStarArray } from '@/utils/helpers';

const StarRating = memo(function StarRating({ rate, count }) {
  const { full, half, empty } = getStarArray(rate);
  return (
    <div className="flex items-center gap-1">
      {Array(full).fill(0).map((_, i) => <Star key={'f' + i} className="w-4 h-4 fill-amazon-yellow text-amazon-yellow" />)}
      {half === 1 && <StarHalf className="w-4 h-4 fill-amazon-yellow text-amazon-yellow" />}
      {Array(empty).fill(0).map((_, i) => <Star key={'e' + i} className="w-4 h-4 text-gray-300 dark:text-gray-600" />)}
      {count !== undefined && <span className="text-xs text-amazon-blue ml-1">({count})</span>}
    </div>
  );
});

export default StarRating;
