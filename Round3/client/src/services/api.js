import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api",
});

export const fetchCareers = (entry) =>
  API.get(`/careers?entry=${entry}`);

export const fetchCoursesByCareer = (careerId) =>
  API.get(`/courses/by-career/${careerId}`);

export const fetchCourseDetails = (courseId) =>
  API.get(`/courses/${courseId}`);
