/**
 * The eight-pointed star of the tiled shrines and mosques of Multan and Bahawalpur.
 * Placed side by side, the stars leave crosses between them.
 */
export function star(x: number, y: number, radius: number): string {
  const points = Array.from({ length: 16 }, (_, index) => {
    // Two squares, one turned by 45 degrees, meet at this inner radius
    const length = index % 2 ? radius * (Math.cos(Math.PI / 4) / Math.cos(Math.PI / 8)) : radius;
    const angle = (index * Math.PI) / 8;
    return `${(x + Math.cos(angle) * length).toFixed(2)} ${(y + Math.sin(angle) * length).toFixed(2)}`;
  });
  return `M${points.join("L")}Z`;
}
