export const productService = {
  async search(query: string) {
    try {
      const response = await fetch("/catalogue-suggestions?q=" + encodeURIComponent(query));
      if (response.ok) return response.json();
    } catch {}
    return { products: [], categories: [] };
  }
};
