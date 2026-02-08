// components/LanguageSwitcher.tsx
import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { useTranslation } from 'react-i18next';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const LanguageSwitcher = () => {
  const { i18n } = useTranslation();

  const toggleLanguage = async () => {
    const currentLang = i18n.language;
    const nextLang = currentLang === 'en' ? 'uk' : 'en';
    
    await i18n.changeLanguage(nextLang);
    await AsyncStorage.setItem('language', nextLang);
  };

  return (
    <TouchableOpacity onPress={toggleLanguage} style={styles.button}>
      <Text style={styles.text}>
        {i18n.language === 'en' ? '🇺🇸 EN' : '🇺🇦 UA'}
      </Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    padding: 8,
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#333'
  },
  text: {
    color: '#fff',
    fontSize: 14,
    fontWeight: 'bold',
  }
});