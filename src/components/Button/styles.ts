import { StyleSheet } from 'react-native';
import type { ThemeColors } from '../../theme/colors';

export const makeStyles = (c: ThemeColors) =>
  StyleSheet.create({
    btn: {
      height: 54,
      borderRadius: 22,
      backgroundColor: c.primary,
      alignItems: 'center',
      justifyContent: 'center',
    },
    disabledBtn: {
      backgroundColor: c.muted,
      opacity: 0.6,
    },
    text: {
      color: '#FFFFFF',
      fontSize: 15,
      fontWeight: '900',
    },
    disabledText: {
      color: c.subText,
    },
  });
