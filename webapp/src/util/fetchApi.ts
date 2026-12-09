const apiUrl = import.meta.env.VITE_API_URL;

// GET request using fetch for the Flask API
export const fetchApi = (endpoint: string, method = "GET") => {
  return fetch(`${apiUrl}${endpoint}`, {
    method,
    headers: {
      "Content-Type": "application/json",
    },
  }).then((response: Response) => {
    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }
    return response.json();
  });
};
