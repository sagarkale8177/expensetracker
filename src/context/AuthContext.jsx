import { createContext, useContext, useEffect, useMemo, useState } from "react";

const AuthContext = createContext(null);

function loadUsers() {
  try {
    return JSON.parse(localStorage.getItem("users") || "[]");
  } catch {
    return [];
  }
}

function saveUsers(users) {
  localStorage.setItem("users", JSON.stringify(users));
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const storedUser = localStorage.getItem("authUser");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const login = ({ email, password }) => {
    const normalizedEmail = email.trim().toLowerCase();
    const users = loadUsers();
    const foundUser = users.find(
      (stored) => stored.email === normalizedEmail && stored.password === password,
    );

    if (!foundUser) {
      throw new Error("Invalid email or password.");
    }

    localStorage.setItem("authUser", JSON.stringify(foundUser));
    setUser(foundUser);
    return foundUser;
  };

  const signup = ({ name, email, password }) => {
    const normalizedEmail = email.trim().toLowerCase();
    const users = loadUsers();

    if (users.some((stored) => stored.email === normalizedEmail)) {
      throw new Error("This email is already registered.");
    }

    const newUser = {
      id: Date.now(),
      name: name.trim(),
      email: normalizedEmail,
      password,
    };

    const updatedUsers = [...users, newUser];
    saveUsers(updatedUsers);
    localStorage.setItem("authUser", JSON.stringify(newUser));
    setUser(newUser);
    return newUser;
  };

  const logout = () => {
    localStorage.removeItem("authUser");
    setUser(null);
  };

  const value = useMemo(
    () => ({ user, login, logout, signup, isAuthenticated: Boolean(user) }),
    [user],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
}
