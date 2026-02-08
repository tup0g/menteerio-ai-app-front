import React, { useState, useEffect } from 'react';
import { 
  View, Text, TextInput, TouchableOpacity, StyleSheet, 
  KeyboardAvoidingView, Platform, ActivityIndicator 
} from 'react-native';
import { useAuthStore } from '../../store/authStore';
import { Stack } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useTranslation } from 'react-i18next';
import { LanguageSwitcher } from '../../components/LanguageSwitcher';

export default function LoginScreen() {
  const { t } = useTranslation();
  const [isRegistering, setIsRegistering] = useState(false);
  
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [validationError, setValidationError] = useState<string | null>(null);
  
  const { login, register, isLoading, error: storeError } = useAuthStore();

  useEffect(() => {
    setValidationError(null);
  }, [isRegistering]);

  const handleSubmit = () => {
    setValidationError(null);
    if (!email || !password) {
      setValidationError(t('fill_all_fields'));
      return;
    }
    if (isRegistering) {
      if (password !== confirmPassword) {
        setValidationError(t('passwords_mismatch'));
        return;
      }
      if (password.length < 6) {
        setValidationError(t('password_too_short'));
        return;
      }
      register({ email, password });
    } else {
      login({ email, password });
    }
  };

  // Заглушка для кнопок Google/Apple
  const handleSocialLogin = (provider: string) => {
    alert(t('social_login_unavailable', { provider }));
  };

  return (
    <KeyboardAvoidingView 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
    >
      <Stack.Screen options={{ headerShown: false }} />

      {/* --- КНОПКА МОВИ --- */}
      <View style={styles.langSwitchContainer}>
        <LanguageSwitcher />
      </View>

      <View style={styles.content}>
        <Text style={styles.title}>{t('app_name')}</Text>
        <Text style={styles.subtitle}>
          {isRegistering ? t('create_account') : t('welcome_back')}
        </Text>

        {(storeError || validationError) && (
            <Text style={styles.errorText}>
                {validationError || storeError}
            </Text>
        )}

        <View style={styles.inputContainer}>
          <Text style={styles.label}>{t('email_label')}</Text>
          <TextInput 
            style={styles.input} 
            placeholder={t('email_placeholder')} 
            placeholderTextColor="#666"
            autoCapitalize="none"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
          />
        </View>

        <View style={styles.inputContainer}>
          <Text style={styles.label}>{t('password_label')}</Text>
          <TextInput 
            style={styles.input} 
            placeholder="••••••••" 
            placeholderTextColor="#666"
            secureTextEntry
            value={password}
            onChangeText={setPassword}
          />
        </View>

        {isRegistering && (
            <View style={styles.inputContainer}>
            <Text style={styles.label}>{t('confirm_password_label')}</Text>
            <TextInput 
                style={styles.input} 
                placeholder="••••••••" 
                placeholderTextColor="#666"
                secureTextEntry
                value={confirmPassword}
                onChangeText={setConfirmPassword}
            />
            </View>
        )}

        {/* MAIN ACTION BUTTON (White Silk) */}
        <TouchableOpacity 
          style={styles.button} 
          onPress={handleSubmit}
          disabled={isLoading}
        >
          {isLoading ? (
            <ActivityIndicator color="#000" />
          ) : (
            <Text style={styles.buttonText}>
              {isRegistering ? t('register_button') : t('login_button')}
            </Text>
          )}
        </TouchableOpacity>

        <TouchableOpacity 
          style={styles.switchButton} 
          onPress={() => setIsRegistering(!isRegistering)}
        >
          <Text style={styles.switchText}>
            {isRegistering 
              ? t('have_account_login') 
              : t('no_account_register')}
          </Text>
        </TouchableOpacity>

        {/* DIVIDER */}
        <View style={styles.dividerContainer}>
            <View style={styles.dividerLine} />
            <Text style={styles.dividerText}>{t('or')}</Text>
            <View style={styles.dividerLine} />
        </View>

        {/* SOCIAL BUTTONS */}
        <TouchableOpacity style={styles.socialButton} onPress={() => handleSocialLogin('Google')}>
            <Ionicons name="logo-google" size={20} color="#fff" style={styles.socialIcon} />
            <Text style={styles.socialButtonText}>{t('continue_google')}</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.socialButton} onPress={() => handleSocialLogin('Apple')}>
            <Ionicons name="logo-apple" size={20} color="#fff" style={styles.socialIcon} />
            <Text style={styles.socialButtonText}>{t('continue_apple')}</Text>
        </TouchableOpacity>

      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  // SILK & DARK THEME
  container: { flex: 1, backgroundColor: '#121212', justifyContent: 'center' },
  langSwitchContainer: {
    position: 'absolute',
    top: 50, 
    right: 20,
    zIndex: 10,
  },
  content: { padding: 24 },
  
  // Title: Silk Silver
  title: { fontSize: 32, fontWeight: 'bold', color: '#E0E0E0', textAlign: 'center', marginBottom: 8 },
  subtitle: { fontSize: 18, color: '#888', textAlign: 'center', marginBottom: 32 },
  
  inputContainer: { marginBottom: 16 },
  label: { fontSize: 14, fontWeight: '600', color: '#CCC', marginBottom: 8 },
  input: { 
    height: 50, borderWidth: 1, borderColor: '#333', borderRadius: 12, 
    paddingHorizontal: 16, fontSize: 16, 
    backgroundColor: '#1E1E1E', 
    color: '#FFFFFF' 
  },
  
  // Main Button: White/Light Grey (Silk) - High Contrast
  button: { 
    backgroundColor: '#E0E0E0',
    height: 50, borderRadius: 12, 
    justifyContent: 'center', alignItems: 'center', marginTop: 16 
  },
  buttonText: { color: '#000', fontSize: 16, fontWeight: 'bold' }, 
  
  switchButton: { marginTop: 20, alignItems: 'center' },
  switchText: { color: '#AAAAAA', fontSize: 14 },
  
  errorText: { color: '#ff6b6b', textAlign: 'center', marginBottom: 16, fontWeight: '500' },

  // Social & Divider Styles
  dividerContainer: { 
      flexDirection: 'row', alignItems: 'center', marginVertical: 30 
  },
  dividerLine: { flex: 1, height: 1, backgroundColor: '#333' },
  dividerText: { marginHorizontal: 10, color: '#666', fontSize: 14 },

  socialButton: {
      flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
      backgroundColor: '#2C2C2C',
      height: 50, borderRadius: 12, marginBottom: 12,
      borderWidth: 1, borderColor: '#333'
  },
  socialIcon: { marginRight: 10 },
  socialButtonText: { color: '#fff', fontSize: 16, fontWeight: '500' }
});
