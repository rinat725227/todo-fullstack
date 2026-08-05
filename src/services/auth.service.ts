import AsyncStorage from '@react-native-async-storage/async-storage';

const TOKEN_KEY = 'auth_token';
const LAST_USERNAME_KEY = 'last_username';

export const saveLastUsername = async (name: string) => {
  try {
    await AsyncStorage.setItem(LAST_USERNAME_KEY, name);
  } catch (error) {
    console.error('Failed to save last username:', error);
  }
};

export const getLastUsername = async (): Promise<string | null> => {
  try {
    return await AsyncStorage.getItem(LAST_USERNAME_KEY);
  } catch {
    return null;
  }
};

export const removeLastUsername = async () => {
  try {
    await AsyncStorage.removeItem(LAST_USERNAME_KEY);
  } catch (error) {
    console.error('Failed to remove last username:', error);
  }
};

export const saveToken = async (token: string) => {
  try {
    await AsyncStorage.setItem(TOKEN_KEY, token);
  } catch (error) {
    console.error('Failed to save token:', error);
  }
};

export const getToken = async () => {
  try {
    return await AsyncStorage.getItem(TOKEN_KEY);
  } catch (error) {
    console.error('Failed to get token:', error);
    return null;
  }
};

export const removeToken = async () => {
  try {
    await AsyncStorage.removeItem(TOKEN_KEY);
  } catch (error) {
    console.error('Failed to remove token:', error);
  }
};
