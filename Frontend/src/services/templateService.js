import axios from "axios";

const API_URL = "http://localhost:5000/api/templates";

export const getTemplates = async () => {
  const response = await axios.get(API_URL);
  return response.data;
};

export const createTemplate = async (templateData) => {
  const response = await axios.post(
    API_URL,
    templateData
  );

  return response.data;
};