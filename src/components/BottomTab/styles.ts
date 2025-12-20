import { StyleSheet } from 'react-native';
import type { ThemeColors } from '../../theme/colors';

export const makeStyles = (c: ThemeColors) =>
  StyleSheet.create({
    root: {
      position: 'absolute',
      left: 16,
      right: 16,
      bottom: 16,
      height: 68,
      borderRadius: 30,
      backgroundColor: c.card,
      flexDirection: 'row',
      justifyContent: 'space-around',
      alignItems: 'center',
      shadowColor: c.shadow,
      shadowOpacity: 0.15,
      shadowRadius: 20,
      shadowOffset: { width: 0, height: 10 },
      elevation: 10,
      borderWidth: 1,
      borderColor: c.border,
    },
    item: { flex: 1, alignItems: 'center' },
  });
