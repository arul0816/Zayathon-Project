import axios from "axios";

export const runDeepResearch = async (query = "test") => {
  const res = await axios.get("http://localhost:8000/test");
  return res.data;
};
