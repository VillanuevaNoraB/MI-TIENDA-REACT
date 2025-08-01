export const getProductsApi = async () => {
  const endpoint = await fetch(
    "https://6882838a21fa24876a9b19bd.mockapi.io/ALFAJORstore/products"
  );
  const data = await endpoint.json();
  return data;
};