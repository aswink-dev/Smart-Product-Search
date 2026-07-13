import axios from "axios";

const BASE_URL = "https://dummyjson.com/products/search";

export const searchProducts = async (query) => {
  const response = await axios.get(`${BASE_URL}?q=${query}`);
  return response.data.products;
};
