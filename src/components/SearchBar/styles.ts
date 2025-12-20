import { StyleSheet } from 'react-native';
import type { ThemeColors } from '../../theme/colors';

export const makeStyles = (c: ThemeColors) =>
  StyleSheet.create({
    container: {
      flexDirection: 'row',
      alignItems: 'center',
      height: 52,
      borderRadius: 16,
      backgroundColor: c.card,
      paddingHorizontal: 12,
      borderWidth: 1,
      borderColor: c.border,
      marginBottom: 16,
    },

    searchIcon: {
      marginRight: 8,
    },

    input: {
      flex: 1,
      color: c.text,
      fontSize: 13,
      paddingVertical: 0, // Android fix
    },

    filter: {
      width: 36,
      height: 36,
      borderRadius: 12,
      backgroundColor: c.primary,
      alignItems: 'center',
      justifyContent: 'center',
    },
  });
