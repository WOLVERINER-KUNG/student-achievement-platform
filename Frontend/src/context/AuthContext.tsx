import { createContext, useContext, useState, ReactNode } from "react";

export type UserRole = "ADMIN" | "STUDENT";

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  studentId?: string;
  department?: string;
  year?: string;
  phone?: string;
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<boolean>;
  register: (data: RegisterData) => Promise<boolean>;
  logout: () => void;
  updateProfile: (data: Partial<User>) => void;
  isAuthenticated: boolean;
}

interface RegisterData {
  name: string;
  email: string;
  password: string;
  role: UserRole;
  studentId?: string;
  department?: string;
}

const AuthContext = createContext<AuthContextType | null>(null);

const MOCK_USERS: (User & { password: string })[] = [
  { id: "1", name: "Admin User", email: "admin@college.edu", password: "admin123", role: "ADMIN" },
  { id: "2", name: "Rahul Sharma", email: "rahul@college.edu", password: "student123", role: "STUDENT", studentId: "STU001", department: "Computer Science", year: "3rd Year" },
  { id: "3", name: "Priya Patel", email: "priya@college.edu", password: "student123", role: "STUDENT", studentId: "STU002", department: "Electronics", year: "2nd Year" },
  { id: "4", name: "Amit Kumar", email: "amit@college.edu", password: "student123", role: "STUDENT", studentId: "STU003", department: "Mechanical", year: "4th Year" },
];

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem("eca_user");
    return saved ? JSON.parse(saved) : null;
  });

  const login = async (email: string, password: string) => {
    const found = MOCK_USERS.find(u => u.email === email && u.password === password);
    if (found) {
      const { password: _, ...userData } = found;
      setUser(userData);
      localStorage.setItem("eca_user", JSON.stringify(userData));
      localStorage.setItem("eca_token", "mock-jwt-token-" + found.id);
      return true;
    }
    return false;
  };

  const register = async (data: RegisterData) => {
    const newUser: User = {
      id: String(MOCK_USERS.length + 1),
      name: data.name,
      email: data.email,
      role: data.role,
      studentId: data.studentId,
      department: data.department,
    };
    setUser(newUser);
    localStorage.setItem("eca_user", JSON.stringify(newUser));
    localStorage.setItem("eca_token", "mock-jwt-token-" + newUser.id);
    return true;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("eca_user");
    localStorage.removeItem("eca_token");
  };

  const updateProfile = (data: Partial<User>) => {
    if (user) {
      const updated = { ...user, ...data };
      setUser(updated);
      localStorage.setItem("eca_user", JSON.stringify(updated));
    }
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout, updateProfile, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
