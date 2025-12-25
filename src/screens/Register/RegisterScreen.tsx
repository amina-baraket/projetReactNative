import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import { RootStackParamList } from '../../navigation/types';
import { useTheme } from '../../theme/ThemeProvider';
import { makeStyles } from './styles';
import AuthInput from '../../components/Input/AuthInput';
import PrimaryButton from '../../components/Button/PrimaryButton';
import { authService, validateEmail, validateName, validatePassword } from '../../services/authService';

type Props = NativeStackScreenProps<RootStackParamList, 'Register'>;

const RegisterScreen: React.FC<Props> = ({ navigation }) => {
    const { c } = useTheme();
    const styles = makeStyles(c);

    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [errors, setErrors] = useState<{
        name?: string;
        email?: string;
        password?: string;
        confirmPassword?: string;
        general?: string;
    }>({});

    const validateForm = (): boolean => {
        const newErrors: {
            name?: string;
            email?: string;
            password?: string;
            confirmPassword?: string;
        } = {};

        const nameValidation = validateName(name);
        if (!nameValidation.isValid) {
            newErrors.name = nameValidation.error;
        }

        if (!email.trim()) {
            newErrors.email = 'L\'adresse email est requise';
        } else if (!validateEmail(email)) {
            newErrors.email = 'Adresse email invalide';
        }

        const passwordValidation = validatePassword(password);
        if (!passwordValidation.isValid) {
            newErrors.password = passwordValidation.error;
        }

        if (!confirmPassword.trim()) {
            newErrors.confirmPassword = 'La confirmation du mot de passe est requise';
        } else if (password !== confirmPassword) {
            newErrors.confirmPassword = 'Les mots de passe ne correspondent pas';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleRegister = async () => {
        if (!validateForm()) {
            return;
        }

        setLoading(true);
        setErrors({});

        try {
            const response = await authService.register({
                name,
                email,
                password,
                confirmPassword
            });

            if (response.success) {
                // Inscription réussie
                Alert.alert(
                    'Inscription réussie',
                    `Bienvenue ${response.user?.name || 'utilisateur'} !`,
                    [{ text: 'OK', onPress: () => navigation.replace('Home') }]
                );
            } else {
                // Erreur d'inscription
                setErrors({ general: response.error || 'Erreur lors de l\'inscription' });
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
                    <Text style={styles.title}>Create Account</Text>
                    <Text style={styles.subtitle}>Join our coffee community today</Text>
                </View>

                <View style={styles.form}>
                    <AuthInput
                        placeholder="Full Name"
                        icon="person-outline"
                        value={name}
                        onChangeText={(text) => {
                            setName(text);
                            if (errors.name) {
                                setErrors(prev => ({ ...prev, name: undefined }));
                            }
                        }}
                        error={errors.name}
                        hasError={!!errors.name}
                    />
                    <AuthInput
                        placeholder="Email Address"
                        icon="mail-outline"
                        value={email}
                        onChangeText={(text) => {
                            setEmail(text);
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
                            if (errors.password) {
                                setErrors(prev => ({ ...prev, password: undefined }));
                            }
                        }}
                        secureTextEntry
                        error={errors.password}
                        hasError={!!errors.password}
                    />
                    <AuthInput
                        placeholder="Confirm Password"
                        icon="lock-closed-outline"
                        value={confirmPassword}
                        onChangeText={(text) => {
                            setConfirmPassword(text);
                            if (errors.confirmPassword) {
                                setErrors(prev => ({ ...prev, confirmPassword: undefined }));
                            }
                        }}
                        secureTextEntry
                        error={errors.confirmPassword}
                        hasError={!!errors.confirmPassword}
                    />
                    {errors.general && (
                        <Text style={styles.errorText}>{errors.general}</Text>
                    )}
                </View>

                <PrimaryButton
                    title="Sign Up"
                    onPress={handleRegister}
                    loading={loading}
                    disabled={loading}
                />

                <View style={styles.footer}>
                    <Text style={styles.footerText}>Already have an account? </Text>
                    <TouchableOpacity onPress={() => navigation.navigate('Login')}>
                        <Text style={styles.linkText}>Sign In</Text>
                    </TouchableOpacity>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
};

export default RegisterScreen;
