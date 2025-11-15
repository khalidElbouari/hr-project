import axios from "axios";

const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

// Create axios instance with default config
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Add token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Handle 401 errors (unauthorized)
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem("token");
      window.location.href = "/login";
    }
    return Promise.reject(error);
  }
);

// ==================== AUTH API ====================
export const authAPI = {
  login: (credentials) => api.post("/auth/login", credentials),
  logout: () => {
    localStorage.removeItem("token");
  },
};

// ==================== EMPLOYEE API ====================
export const employeeAPI = {
  getAll: () => api.get("/employees"),
  getById: (id) => api.get(`/employees/${id}`),
  getDetails: (id) => api.get(`/employees/${id}/details`),
  create: (data) => api.post("/employees", data),
  update: (id, data) => api.put(`/employees/${id}`, data),
  delete: (id) => api.delete(`/employees/${id}`),
  importXML: (formData) =>
    api.post("/employees/import-xml", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    }),
  getByDepartment: (deptId) => api.get(`/employees/departments/${deptId}/employees`),
};

// ==================== DEPARTMENT API ====================
export const departmentAPI = {
  getAll: () => api.get("/employees/departments"),
  getById: (id) => api.get(`/employees/departments/${id}`),
  create: (data) => api.post("/employees/departments", data),
  update: (id, data) => api.put(`/employees/departments/${id}`, data),
  delete: (id) => api.delete(`/employees/departments/${id}`),
  importXML: (formData) =>
    api.post("/employees/import-departments-xml", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    }),
  getEmployees: (deptId) => api.get(`/employees/departments/${deptId}/employees`),
  getProjects: (deptId) => api.get(`/employees/departments/${deptId}/projects`),
};

// ==================== PROJECT API ====================
export const projectAPI = {
  getAll: () => api.get("/employees/projects"),
  getById: (id) => api.get(`/employees/projects/${id}`),
  create: (data) => api.post("/employees/projects", data),
  update: (id, data) => api.put(`/employees/projects/${id}`, data),
  delete: (id) => api.delete(`/employees/projects/${id}`),
  importXML: (formData) =>
    api.post("/employees/import-projects-xml", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    }),
};

// ==================== IMPORT API ====================
export const importAPI = {
  importAll: (formData) =>
    api.post("/employees/import-all-xml", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    }),
};

export default api;