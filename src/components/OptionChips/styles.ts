import { StyleSheet } from 'react-native';
import type { ThemeColors } from '../../theme/colors';

export const makeStyles = (c: ThemeColors) =>
  StyleSheet.create({
    block: { marginTop: 14 },
    title: { fontSize: 13, fontWeight: '700', color: c.text, marginBottom: 10 },
    row: { flexDirection: 'row', gap: 10 },

    chip: {
      paddingHorizontal: 16,
      height: 34,
      borderRadius: 18,
      backgroundColor: c.muted,
      alignItems: 'center',
      justifyContent: 'center',
      borderWidth: 1,
      borderColor: c.border,
    },
    chipActive: {
      backgroundColor: c.primary,
      borderColor: c.primary,
    },

    text: { fontSize: 12, fontWeight: '700', color: c.text },
    textActive: { color: '#FFFFFF' },
  });
