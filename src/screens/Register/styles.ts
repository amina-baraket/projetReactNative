import { StyleSheet } from 'react-native';
import { ThemeColors } from '../../theme/colors';

export const makeStyles = (c: ThemeColors) =>
    StyleSheet.create({
        screen: {
            flexGrow: 1,
            backgroundColor: c.bg,
            paddingHorizontal: 24,
            justifyContent: 'center',
            paddingVertical: 40,
        },
        header: {
            marginBottom: 32,
        },
        title: {
            fontSize: 28,
            fontWeight: '800',
            color: c.text,
            marginBottom: 8,
        },
        subtitle: {
            fontSize: 14,
            color: c.subText,
        },
        form: {
            gap: 16,
            marginBottom: 32,
        },
        footer: {
            flexDirection: 'row',
            justifyContent: 'center',
            marginTop: 24,
        },
        footerText: {
            fontSize: 14,
            color: c.subText,
        },
        linkText: {
            fontSize: 14,
            color: c.primary,
            fontWeight: '700',
        },
        errorText: {
            color: c.danger,
            fontSize: 14,
            textAlign: 'center',
            marginTop: 8,
            fontWeight: '500',
        },
    });
