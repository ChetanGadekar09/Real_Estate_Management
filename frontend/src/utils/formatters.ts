// src/utils/formatters.ts
export const formatPrice = (price: string | number): string => {
  if (!price) return 'Price on Request';

  // Remove commas if the input is a string like "12,50,00,000"
  const cleanPrice = typeof price === 'string' 
    ? price.replace(/,/g, '') 
    : price;
    
  const num = Number(cleanPrice);
  if (isNaN(num)) return price.toString(); 
  
  if (num >= 10000000) {
    return `₹${(num / 10000000).toFixed(2).replace(/\.00$/, '')} Cr`;
  } else if (num >= 100000) {
    return `₹${(num / 100000).toFixed(2).replace(/\.00$/, '')} L`;
  }
  
  return `₹${num.toLocaleString('en-IN')}`;
};