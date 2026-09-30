import axios from "axios";

const API_URL = "http://localhost:5000/api/contact";

export const sendContactMessage = async (contactData) => {
  const response = await axios.post(API_URL, contactData);

  return response.data;
};

export const getContactMessages = async () => {
  const response = await axios.get(API_URL);

  return response.data;
};