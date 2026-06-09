import axios from 'axios';

const API_BASE_URL = '/api';

// Single backend call — Python backend handles scraping + full Gemini AI analysis
// including short_title and highlights in one request (no second Gemini call)
export const analyzeProduct = async (url) => {
  const response = await axios.post(`${API_BASE_URL}/analyze`, { url });
  const { product, pros, cons, verdict, offers = [], short_title, highlights = [] } = response.data;

  return {
    product,
    pros,
    cons,
    offers,
    verdict,
    shortTitle: short_title || product.title,
    highlights,
  };
};

// Compare two analyzed products using server-side endpoint
export const compareProducts = async (p1, p2) => {
  try {
    const response = await axios.post(`${API_BASE_URL}/compare`, { p1, p2 });
    return response.data;
  } catch (error) {
    console.error('Comparison Error:', error);
    return null;
  }
};
