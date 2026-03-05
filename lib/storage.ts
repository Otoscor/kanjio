/**
 * Custom storage adapter for Zustand persist
 * Uses AsyncStorage on native (no size limit), localStorage on web
 * Note: SecureStore has 2KB limit per key on iOS which can truncate progress data
 */

import AsyncStorage from '@react-native-async-storage/async-storage';
import { Platform } from 'react-native';
import { StateStorage } from 'zustand/middleware';

export const expoStorage: StateStorage = {
  getItem: async (name: string): Promise<string | null> => {
    try {
      if (Platform.OS === 'web') {
        return localStorage.getItem(name);
      }
      return await AsyncStorage.getItem(name);
    } catch (error) {
      console.warn('Error getting item from storage:', error);
      return null;
    }
  },
  setItem: async (name: string, value: string): Promise<void> => {
    try {
      if (Platform.OS === 'web') {
        localStorage.setItem(name, value);
        return;
      }
      await AsyncStorage.setItem(name, value);
    } catch (error) {
      console.warn('Error setting item in storage:', error);
    }
  },
  removeItem: async (name: string): Promise<void> => {
    try {
      if (Platform.OS === 'web') {
        localStorage.removeItem(name);
        return;
      }
      await AsyncStorage.removeItem(name);
    } catch (error) {
      console.warn('Error removing item from storage:', error);
    }
  },
};
