import { StyleSheet } from 'react-native';
import type { ThemeColors } from '../../theme/colors';

export const makeStyles = (c: ThemeColors) =>
  StyleSheet.create({
    screen: {
      flex: 1,
      backgroundColor: c.bg,
    },

    title: {
      fontSize: 22,
      fontWeight: '800',
      color: c.text,
      paddingHorizontal: 20,
      paddingTop: 20,
    },

    center: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
      paddingHorizontal: 20,
      paddingBottom: 120, // space for bottom tab
    },

    avatar: {
      width: 110,
      height: 110,
      borderRadius: 55,
      marginBottom: 12,
    },

    name: {
      fontSize: 18,
      fontWeight: '900',
      color: c.text,
    },

    email: {
      fontSize: 12,
      color: c.subText,
      marginTop: 4,
      marginBottom: 16,
    },

    card: {
      width: '100%',
      borderRadius: 18,
      backgroundColor: c.card,
      padding: 14,
      shadowColor: c.shadow,
      shadowOpacity: 0.10,
      shadowRadius: 12,
      shadowOffset: { width: 0, height: 8 },
      elevation: 3,
      marginBottom: 18,
      borderWidth: 1,
      borderColor: c.border,
    },

    row: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginTop: 8,
    },

    label: {
      fontSize: 12,
      color: c.subText,
    },

    value: {
      fontSize: 12,
      fontWeight: '800',
      color: c.text,
    },

    btn: {
      width: '100%',
      height: 52,
      borderRadius: 22,
      backgroundColor: c.primary,
      alignItems: 'center',
      justifyContent: 'center',
      marginTop: 10,
    },

    btnText: {
      color: '#FFFFFF',
      fontWeight: '900',
      fontSize: 14,
    },

    btnOutline: {
      backgroundColor: 'transparent',
      borderWidth: 1.5,
      borderColor: c.primary,
    },

    btnOutlineText: {
      color: c.primary,
    },

    btnGhost: {
      backgroundColor: c.muted,
      borderWidth: 1,
      borderColor: c.border,
    },

    btnGhostText: {
      color: c.text,
    },
  });
