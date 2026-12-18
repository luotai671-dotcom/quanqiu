export function filterServices(
  services,
  { query = '', routeCategory = 'all', priceTier = 'all', couponOnly = false } = {}
) {
  const q = query.trim().toLowerCase();
  return services
    .filter((item) => {
      if (routeCategory !== 'all' && item.routeCategory !== routeCategory) {
        return false;
      }
      if (priceTier !== 'all' && item.priceTier !== priceTier) {
        return false;
      }
      if (couponOnly && (!item.couponCode || item.couponCode === '未提供')) {
        return false;
      }
      if (q) {
        const haystack = [
          item.name,
          item.id,
          item.dossierCode,
          item.routeType,
          item.protocol,
          item.couponCode,
          item.description,
          ...item.useCases
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(q)) {
          return false;
        }
      }
      return true;
    })
    .sort((a, b) => a.displayRank - b.displayRank);
}
