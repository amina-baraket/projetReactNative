import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, SafeAreaView } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import { RootStackParamList } from '../../navigation/types';
import { useTheme } from '../../theme/ThemeProvider';
import { makeStyles } from './styles';
import AuthInput from '../../components/Input/AuthInput';
import PrimaryButton from '../../components/Button/PrimaryButton';

type Props = NativeStackScreenProps<RootStackParamList, 'Register'>;

const RegisterScreen: React.FC<Props> = ({ navigation }) => {
    const { c } = useTheme();
    const styles = makeStyles(c);

    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');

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
                        onChangeText={setName}
                    />
                    <AuthInput
                        placeholder="Email Address"
                        icon="mail-outline"
                        value={email}
                        onChangeText={setEmail}
                    />
                    <AuthInput
                        placeholder="Password"
                        icon="lock-closed-outline"
                        value={password}
                        onChangeText={setPassword}
                        secureTextEntry
                    />
                    <AuthInput
                        placeholder="Confirm Password"
                        icon="lock-closed-outline"
                        value={confirmPassword}
                        onChangeText={setConfirmPassword}
                        secureTextEntry
                    />
                </View>

                <PrimaryButton
                    title="Sign Up"
                    onPress={() => navigation.replace('Home')}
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
