import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';
import i18n from '../locales/i18n';

const CURRENCY_KEY = 'app_currency';

const useAppStore = create((set) => ({
  selectedLanguage: i18n.language,
  selectedCurrency: 'USD',

  setLanguage: (lang) => {
    i18n.changeLanguage(lang);
    set({ selectedLanguage: lang });
  },

  setCurrency: async (currency) => {
    await AsyncStorage.setItem(CURRENCY_KEY, currency);
    set({ selectedCurrency: currency });
  },

  hydrate: async () => {
    const savedCurrency = await AsyncStorage.getItem(CURRENCY_KEY);
    if (savedCurrency) {
      set({ selectedCurrency: savedCurrency });
    }
  },
}));

export default useAppStore;
