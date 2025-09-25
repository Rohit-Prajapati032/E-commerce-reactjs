import { getData } from "../../../shared/services/api-client.js";

export const getProducts = async () => {
  try {
    const response = await getData(import.meta.env.VITE_API_URL);
    // console.log(response);
    return response["products"] || [];
  } catch (error) {
    console.error("Error in getProducts:", error);
    return [];
  }
};

