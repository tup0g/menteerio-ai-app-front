// services/i18n.ts
import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Localization from 'expo-localization';

import en from '../locales/en.json';
import uk from '../locales/uk.json';

const resources = {
  en: { translation: en },
  uk: { translation: uk },
};

const initI18n = async () => {
  let savedLanguage = await AsyncStorage.getItem('language');

  if (!savedLanguage) {
    // Якщо мова ще не обрана, беремо з налаштувань телефону
    // Якщо телефон українською -> 'uk', інакше -> 'en'
    const locales = Localization.getLocales();
    const deviceLanguage = locales[0]?.languageCode; 
    savedLanguage = deviceLanguage === 'uk' ? 'uk' : 'en';
  }

  i18n.use(initReactI18next).init({
    compatibilityJSON: 'v4',
    resources,
    lng: savedLanguage,
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false,
    },
  });
};

initI18n();

export default i18n;