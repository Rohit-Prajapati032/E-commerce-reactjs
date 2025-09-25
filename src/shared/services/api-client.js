import axios from "axios";

const axiosObject = axios.create({
  timeout: 10000,
  // baseURL: import.meta.env.VITE_API_URL, // optional
});

export const getData = async (url) => {
  try {
    // console.log(url);
    const response = await axiosObject.get(url);
    // console.log('api-client', response.data.products[0]);
    return response.data;
  } catch (error) {
    console.error("Error fetching products:", error);
    throw error;
  }
};
