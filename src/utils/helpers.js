export const formatPrice = (price) => `$${price.toFixed(2)}`;

export const truncate = (str, len = 60) => str.length > len ? str.slice(0, len) + '…' : str;

export const getStarArray = (rate) => {
  const full = Math.floor(rate);
  const half = rate % 1 >= 0.5 ? 1 : 0;
  const empty = 5 - full - half;
  return { full, half, empty };
};
