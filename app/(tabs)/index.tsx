import React, { useState } from 'react';
import { View, TextInput, TouchableOpacity, Alert, StyleSheet, Text } from 'react-native';
import auth from '@react-native-firebase/auth';
import { createMMKV } from 'react-native-mmkv'; 
import { useRouter } from 'expo-router';

export const storage = createMMKV(); 

const LoginScreen = () => {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSignUp = () => {
    if (!email || !password) {
      Alert.alert('Error', 'Email dan Password tidak boleh kosong.');
      return;
    }

    auth()
      .createUserWithEmailAndPassword(email, password)
      .then(() => {
        Alert.alert('Sukses', 'User berhasil dibuat!');
      })
      .catch(error => {
        Alert.alert('Error Sign Up', error.message);
      });
  };

  const handleLogin = () => {
    if (!email || !password) {
      Alert.alert('Error', 'Email dan Password tidak boleh kosong.');
      return;
    }

    auth()
      .signInWithEmailAndPassword(email, password)
      .then((userCredential) => {
        const displayName = userCredential.user.displayName || userCredential.user.email?.split('@')[0] || 'User';
        Alert.alert('Login Berhasil!', `Selamat datang, ${displayName}`);
        
        storage.set("user.email", userCredential.user.email ?? "");
        storage.set("user.displayName", displayName);
        storage.set("user.isLoggedIn", true);

        router.replace("/(tabs)/MahasiswaScreen");
      })
      .catch(error => {
        Alert.alert('Login Gagal', error.message);
      });
  };

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>Welcome!</Text>
        <Text style={styles.subtitle}>Silakan login untuk melanjutkan</Text>
        
        <View style={styles.inputContainer}>
          <Text style={styles.label}>Email</Text>
          <TextInput
            placeholder="your.email@example.com"
            onChangeText={setEmail}
            value={email}
            keyboardType="email-address"
            autoCapitalize="none"
            style={styles.input}
            placeholderTextColor="#B8A4C9"
          />
        </View>

        <View style={styles.inputContainer}>
          <Text style={styles.label}>Password</Text>
          <TextInput
            placeholder="••••••••"
            onChangeText={setPassword}
            value={password}
            secureTextEntry
            style={styles.input}
            placeholderTextColor="#B8A4C9"
          />
        </View>

        <TouchableOpacity 
          style={styles.loginButton} 
          onPress={handleLogin}
          activeOpacity={0.8}
        >
          <Text style={styles.loginButtonText}>Login</Text>
        </TouchableOpacity>

        <View style={styles.divider}>
          <View style={styles.dividerLine} />
          <Text style={styles.dividerText}>atau</Text>
          <View style={styles.dividerLine} />
        </View>

        <TouchableOpacity 
          style={styles.signupButton} 
          onPress={handleSignUp}
          activeOpacity={0.8}
        >
          <Text style={styles.signupButtonText}>Buat Akun Baru</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default LoginScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center', 
    alignItems: 'center', 
    paddingHorizontal: 20,
    backgroundColor: '#F5E6FF', // Lavender pastel
  },
  card: {
    width: '100%',
    maxWidth: 400,
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    padding: 32,
    shadowColor: '#D4A5FF',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.15,
    shadowRadius: 16,
    elevation: 8,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    marginBottom: 8,
    color: '#6B4C9A',
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 14,
    color: '#9B86BD',
    textAlign: 'center',
    marginBottom: 32,
  },
  inputContainer: {
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#6B4C9A',
    marginBottom: 8,
  },
  input: {
    width: '100%',
    padding: 16,
    borderWidth: 2,
    borderColor: '#E8D5F2',
    borderRadius: 12,
    fontSize: 16,
    backgroundColor: '#FDFBFF',
    color: '#333',
  },
  loginButton: {
    width: '100%',
    padding: 16,
    backgroundColor: '#A78BFA', // Purple pastel
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 8,
    shadowColor: '#A78BFA',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  loginButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
  divider: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 24,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: '#E8D5F2',
  },
  dividerText: {
    marginHorizontal: 12,
    color: '#B8A4C9',
    fontSize: 14,
  },
  signupButton: {
    width: '100%',
    padding: 16,
    backgroundColor: '#FFF',
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#FAD4D8', // Pink pastel
    alignItems: 'center',
  },
  signupButtonText: {
    color: '#E06C9F',
    fontSize: 16,
    fontWeight: '600',
  },
});