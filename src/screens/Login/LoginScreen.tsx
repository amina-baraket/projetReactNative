import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import { RootStackParamList } from '../../navigation/types';
import { useTheme } from '../../theme/ThemeProvider';
import { useAuth } from '../../theme/AuthContext';
import { makeStyles } from './styles';
import AuthInput from '../../components/Input/AuthInput';
import PrimaryButton from '../../components/Button/PrimaryButton';
import { authService, validateEmail } from '../../services/authService';

type Props = NativeStackScreenProps<RootStackParamList, 'Login'>;

const LoginScreen: React.FC<Props> = ({ navigation }) => {
    const { c } = useTheme();
    const { login } = useAuth();
    const styles = makeStyles(c);

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [errors, setErrors] = useState<{email?: string; password?: string; general?: string}>({});

    const validateForm = (): boolean => {
        const newErrors: {email?: string; password?: string} = {};

        if (!email.trim()) {
            newErrors.email = 'L\'adresse email est requise';
        } else if (!validateEmail(email)) {
            newErrors.email = 'Adresse email invalide';
        }

        if (!password.trim()) {
            newErrors.password = 'Le mot de passe est requis';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleLogin = async () => {
        if (!validateForm()) {
            return;
        }

        setLoading(true);
        setErrors({});

        try {
            const response = await authService.login({ email, password });

            if (response.success && response.user) {
                // Connexion réussie - sauvegarder l'utilisateur dans le contexte
                await login(response.user);

                // Naviguer vers l'accueil
                Alert.alert(
                    'Connexion réussie',
                    `Bienvenue ${response.user.name} !`,
                    [{ text: 'OK', onPress: () => navigation.replace('Home') }]
                );
            } else {
                // Erreur d'authentification
                setErrors({ general: response.error || 'Erreur lors de la connexion' });
            }
        } catch (error) {
            setErrors({ general: 'Erreur réseau. Veuillez réessayer.' });
        } finally {
            setLoading(false);
        }
    };

    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: c.bg }}>
            <ScrollView contentContainerStyle={styles.screen} showsVerticalScrollIndicator={false}>
                <View style={styles.header}>
                    <Text style={styles.title}>Welcome Back!</Text>
                    <Text style={styles.subtitle}>Sign in to continue your coffee journey</Text>
                </View>

                <View style={styles.form}>
                    <AuthInput
                        placeholder="Email Address"
                        icon="mail-outline"
                        value={email}
                        onChangeText={(text) => {
                            setEmail(text);
                            // Effacer l'erreur email quand l'utilisateur tape
                            if (errors.email) {
                                setErrors(prev => ({ ...prev, email: undefined }));
                            }
                        }}
                        error={errors.email}
                        hasError={!!errors.email}
                    />
                    <AuthInput
                        placeholder="Password"
                        icon="lock-closed-outline"
                        value={password}
                        onChangeText={(text) => {
                            setPassword(text);
                            // Effacer l'erreur password quand l'utilisateur tape
                            if (errors.password) {
                                setErrors(prev => ({ ...prev, password: undefined }));
                            }
                        }}
                        secureTextEntry
                        error={errors.password}
                        hasError={!!errors.password}
                    />
                    {errors.general && (
                        <Text style={styles.errorText}>{errors.general}</Text>
                    )}
                </View>

                <TouchableOpacity style={styles.forgot}>
                    <Text style={styles.forgotText}>Forgot Password?</Text>
                </TouchableOpacity>

                <PrimaryButton
                    title="Sign In"
                    onPress={handleLogin}
                    loading={loading}
                    disabled={loading}
                />

                <View style={styles.footer}>
                    <Text style={styles.footerText}>Don't have an account? </Text>
                    <TouchableOpacity onPress={() => navigation.navigate('Register')}>
                        <Text style={styles.linkText}>Sign Up</Text>
                    </TouchableOpacity>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
};

export default LoginScreen;
