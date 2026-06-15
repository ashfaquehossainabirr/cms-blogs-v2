export const login = (email, password) => {
  if (email === "admin@example.com" && password === "admin123") {
    localStorage.setItem("auth", "true");
    return true;
  }
  return false;
};

export const logout = () => {
  localStorage.removeItem("auth");
};

export const isAuthenticated = () => {
  return localStorage.getItem("auth") === "true";
};