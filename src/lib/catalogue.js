export function collectionProducts(products, collection) {
  return products.filter(product => {
    if (collection === 'apparel') return true;
    if (collection === 'band') return ['band', 'grunge'].includes(product.styleGroup);
    return product.styleGroup === collection || product.collectionSlug === collection;
  });
}

export function sortedProducts(pieces, category, order, counts) {
  const list = pieces.filter(product => category === 'All' || product.category === category);
  return list.sort((a, b) => {
    if (order === 'voted') return (counts[b.id] || 0) - (counts[a.id] || 0);
    if (order === 'price-asc') return a.indicativePrice - b.indicativePrice;
    if (order === 'price-desc') return b.indicativePrice - a.indicativePrice;
    return Number(b.isFeatured) - Number(a.isFeatured);
  });
}
