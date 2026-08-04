export function getLowestPrice(guide) {
  const prices = [guide.shortVersion?.price, guide.longVersion?.price].filter((p) => typeof p === 'number');
  if (prices.length === 0) return null;
  return Math.min(...prices);
}

export function getAllPlatforms(guide) {
  const links = [...(guide.shortVersion?.purchaseLinks || []), ...(guide.longVersion?.purchaseLinks || [])];
  return [...new Set(links.map((link) => link.platform))];
}
