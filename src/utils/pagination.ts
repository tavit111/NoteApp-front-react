function paginate<T>(
  items: T[],
  currentPageNumber: number,
  pageSize: number,
): T[] {
  const startIndex = (currentPageNumber - 1) * pageSize;

  return items.slice(startIndex, startIndex + pageSize);
}

export default {
  paginate,
};
