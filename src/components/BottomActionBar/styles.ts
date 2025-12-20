import { StyleSheet } from 'react-native';
import type { ThemeColors } from '../../theme/colors';

export const makeStyles = (_c: ThemeColors) =>
  StyleSheet.create({
    wrap: {
      position: 'absolute',
      left: 18,
      right: 18,
      bottom: 18,
      zIndex: 999,      // ✅ فوق كلشي
      elevation: 999,   // ✅ Android
    },
    btn: {
      height: 58,
      borderRadius: 22,
      backgroundColor: '#0C3B2E',
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 14,
      shadowColor: '#000',
      shadowOpacity: 0.14,
      shadowRadius: 18,
      shadowOffset: { width: 0, height: 10 },
      elevation: 12,
    },
    btnText: { color: '#FFFFFF', fontSize: 14, fontWeight: '800' },
    divider: { width: 1, height: 18, backgroundColor: 'rgba(255,255,255,0.35)' },
    price: { color: '#FFFFFF', fontSize: 14, fontWeight: '800' },
  });
