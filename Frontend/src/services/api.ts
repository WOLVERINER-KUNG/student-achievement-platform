/**
 * API Service Layer
 * Replace BASE_URL with your Spring Boot backend URL (e.g., http://localhost:8080/api)
 * All functions are ready to connect to REST endpoints.
 */

const BASE_URL = "/api"; // Change to your Spring Boot backend URL

function getHeaders() {
  const token = localStorage.getItem("eca_token");
  return {
    "Content-Type": "application/json",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
}

export const api = {
  // Auth
  login: (email: string, password: string) =>
    fetch(`${BASE_URL}/auth/login`, { method: "POST", headers: getHeaders(), body: JSON.stringify({ email, password }) }),

  register: (data: any) =>
    fetch(`${BASE_URL}/auth/register`, { method: "POST", headers: getHeaders(), body: JSON.stringify(data) }),

  // Achievements
  getAchievements: () =>
    fetch(`${BASE_URL}/achievements`, { headers: getHeaders() }),

  getAchievementsByStudent: (studentId: string) =>
    fetch(`${BASE_URL}/achievements/student/${studentId}`, { headers: getHeaders() }),

  createAchievement: (data: any) =>
    fetch(`${BASE_URL}/achievements`, { method: "POST", headers: getHeaders(), body: JSON.stringify(data) }),

  updateAchievement: (id: string, data: any) =>
    fetch(`${BASE_URL}/achievements/${id}`, { method: "PUT", headers: getHeaders(), body: JSON.stringify(data) }),

  deleteAchievement: (id: string) =>
    fetch(`${BASE_URL}/achievements/${id}`, { method: "DELETE", headers: getHeaders() }),

  // Upload
  uploadCertificate: (id: string, file: File) => {
    const formData = new FormData();
    formData.append("file", file);
    const token = localStorage.getItem("eca_token");
    return fetch(`${BASE_URL}/achievements/${id}/certificate`, {
      method: "POST",
      headers: token ? { Authorization: `Bearer ${token}` } : {},
      body: formData,
    });
  },

  // Leaderboard
  getLeaderboard: () =>
    fetch(`${BASE_URL}/leaderboard`, { headers: getHeaders() }),

  // Profile
  updateProfile: (data: any) =>
    fetch(`${BASE_URL}/profile`, { method: "PUT", headers: getHeaders(), body: JSON.stringify(data) }),
};
