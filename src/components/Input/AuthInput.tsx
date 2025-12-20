import React from 'react';
import { View, TextInput, StyleSheet, ViewStyle } from 'react-native';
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
};

const AuthInput: React.FC<Props> = ({
    placeholder,
    icon,
    value,
    onChangeText,
    secureTextEntry,
    containerStyle,
}) => {
    const { c } = useTheme();
    const styles = makeStyles(c);

    return (
        <View style={[styles.container, containerStyle]}>
            <Ionicons name={icon} size={20} color={c.subText} style={styles.icon} />
            <TextInput
                placeholder={placeholder}
                placeholderTextColor={c.subText}
                value={value}
                onChangeText={onChangeText}
                secureTextEntry={secureTextEntry}
                style={styles.input}
            />
        </View>
    );
};

const makeStyles = (c: ThemeColors) =>
    StyleSheet.create({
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
        icon: {
            marginRight: 12,
        },
        input: {
            flex: 1,
            fontSize: 14,
            color: c.text,
        },
    });

export default AuthInput;
