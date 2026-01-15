import axios from "axios";
const API_URL = "https://jsonplaceholder.typicode.com";

export const fetchTodosAxios = async () => {
const response = await axios.get(`${API_URL}/todos?_limit=10`);
return response.data;
};
