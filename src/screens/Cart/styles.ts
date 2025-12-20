import { StyleSheet } from 'react-native';
import type { ThemeColors } from '../../theme/colors';

export const makeStyles = (c: ThemeColors) =>
  StyleSheet.create({
    screen: { flex: 1, backgroundColor: c.bg },
    content: { paddingHorizontal: 20, paddingTop: 20, paddingBottom: 140 },

    title: { fontSize: 22, fontWeight: '900', color: c.text, marginBottom: 14 },

    summary: {
      marginTop: 10,
      paddingTop: 14,
      borderTopWidth: 1,
      borderTopColor: c.border,
    },

    row: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginTop: 10,
    },

    left: { fontSize: 12, color: c.subText },

    // ✅ right محاذاة يمين و نفس المساحة دايمًا
    right: {
      fontSize: 12,
      color: c.text,
      fontWeight: '700',
      minWidth: 90,
      textAlign: 'right',
    },

    totalLeft: { fontSize: 12, color: c.text, fontWeight: '900' },
    totalRight: {
      fontSize: 12,
      color: c.text,
      fontWeight: '900',
      minWidth: 90,
      textAlign: 'right',
    },

    paymentTitle: { marginTop: 18, fontSize: 12, fontWeight: '900', color: c.text },
    payRow: { flexDirection: 'row', gap: 12, marginTop: 10 },

    payIconWrap: {
      width: 52,
      height: 34,
      borderRadius: 12,
      backgroundColor: c.card,
      borderWidth: 1,
      borderColor: c.border,
      alignItems: 'center',
      justifyContent: 'center',
    },
    payIcon: { width: 32, height: 18, resizeMode: 'contain' },

    buy: {
      marginTop: 18,
      height: 54,
      borderRadius: 22,
      backgroundColor: c.primary,
      alignItems: 'center',
      justifyContent: 'center',
    },
    buyText: { color: '#FFFFFF', fontSize: 14, fontWeight: '900' },
  });
