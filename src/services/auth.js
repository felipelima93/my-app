import React, { createContext, useContext, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import bcrypt from 'bcryptjs';

const AuthContext = createContext({ login: async () => null });

export const AuthProvider = ({ children }) => {
  const login = async (username, password) => {
    // check stored users
    const raw = await AsyncStorage.getItem('users');
    let users = raw ? JSON.parse(raw) : [];
    // simple check
    const found = users.find(u => u.username === username);
    if (found) {
      const match = bcrypt.compareSync(password, found.hash);
      if (match) {
        await AsyncStorage.setItem('role', found.role || 'funcionario');
        return found.role || 'funcionario';
      }
    }
    // fallback hardcoded admin
    if (username === 'admin' && password === 'admin') {
      await AsyncStorage.setItem('role', 'admin');
      return 'admin';
    }
    return null;
  };

  return <AuthContext.Provider value={{ login }}>{children}</AuthContext.Provider>;
};

export const useAuth = () => useContext(AuthContext);

export async function register(username, password) {
  const raw = await AsyncStorage.getItem('users');
  let users = raw ? JSON.parse(raw) : [];
  const hash = bcrypt.hashSync(password, 8);
  users.push({ username, hash, role: 'funcionario' });
  await AsyncStorage.setItem('users', JSON.stringify(users));
}

export async function logout() {
  await AsyncStorage.removeItem('role');
}
