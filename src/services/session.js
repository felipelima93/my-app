// simple session helpers (not used heavily in prototype)
import AsyncStorage from '@react-native-async-storage/async-storage';

export const setRole = async (role) => AsyncStorage.setItem('role', role);
export const getRole = async () => AsyncStorage.getItem('role');
