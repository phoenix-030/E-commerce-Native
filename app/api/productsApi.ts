import axios from "axios";

// structure of pro
export type Product = {
  id: number;
  title: string;
  price: number;
  category: string;
  thumbnail: string;
};


export const getProducts = async (): Promise<Product[]> => {
  try {
   
    const response = await axios.get("https://dummyjson.com/products");

   
    return response.data?.products || [];
  } catch (error) {
    
    console.error("Failed to fetch products:", error);
    return [];
  }
};
