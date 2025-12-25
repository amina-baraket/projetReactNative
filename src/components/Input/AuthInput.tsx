import React from 'react';
import { View, TextInput, Text, StyleSheet, ViewStyle } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { useTheme } from '../../theme/ThemeProvider';
import { ThemeColors } from '../../theme/colors';

type Props = {
    placeholder: string;
    icon: string;
    value: string;
    onChangeText: (text: string) => void;
    secureTextEntry?: boolean;
    containerStyle?: ViewStyle;
    error?: string;
    hasError?: boolean;
};

const AuthInput: React.FC<Props> = ({
    placeholder,
    icon,
    value,
    onChangeText,
    secureTextEntry,
    containerStyle,
    error,
    hasError,
}) => {
    const { c } = useTheme();
    const styles = makeStyles(c);

    return (
        <View style={[styles.wrapper, containerStyle]}>
            <View style={[styles.container, hasError && styles.errorContainer]}>
                <Ionicons
                    name={icon}
                    size={20}
                    color={hasError ? c.danger : c.subText}
                    style={styles.icon}
                />
                <TextInput
                    placeholder={placeholder}
                    placeholderTextColor={hasError ? c.danger : c.subText}
                    value={value}
                    onChangeText={onChangeText}
                    secureTextEntry={secureTextEntry}
                    style={[styles.input, hasError && styles.errorInput]}
                />
            </View>
            {error && <Text style={styles.errorText}>{error}</Text>}
        </View>
    );
};

const makeStyles = (c: ThemeColors) =>
    StyleSheet.create({
        wrapper: {
            marginBottom: 16,
        },
        container: {
            flexDirection: 'row',
            alignItems: 'center',
            backgroundColor: c.muted,
            borderRadius: 16,
            paddingHorizontal: 16,
            height: 56,
            borderWidth: 1,
            borderColor: c.border,
        },
        errorContainer: {
            borderColor: c.danger,
            backgroundColor: 'rgba(229, 57, 53, 0.05)',
        },
        icon: {
            marginRight: 12,
        },
        input: {
            flex: 1,
            fontSize: 14,
            color: c.text,
        },
        errorInput: {
            color: c.danger,
        },
        errorText: {
            color: c.danger,
            fontSize: 12,
            marginTop: 4,
            marginLeft: 16,
        },
    });

export default AuthInput;
