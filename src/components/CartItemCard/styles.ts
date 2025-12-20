import { StyleSheet } from 'react-native';
import type { ThemeColors } from '../../theme/colors';

export const makeStyles = (c: ThemeColors) =>
  StyleSheet.create({
    card: {
      flexDirection: 'row',
      backgroundColor: c.card,
      borderRadius: 18,
      padding: 12,
      marginBottom: 14,
      minHeight: 108,
      borderWidth: 1,
      borderColor: c.border,
      shadowColor: c.shadow,
      shadowOpacity: 0.1,
      shadowRadius: 12,
      shadowOffset: { width: 0, height: 8 },
      elevation: 4,
    },

    /* LEFT */
    left: {
      width: 96,
    },

    image: {
      width: 84,
      height: 84,
      borderRadius: 16,
    },

    metaBox: {
      marginTop: 6,
    },

    meta: {
      fontSize: 10.5,
      color: c.subText,
      marginTop: 2,
    },

    metaBold: {
      fontWeight: '900',
      color: c.text,
    },

    /* MIDDLE */
    mid: {
      flex: 1,
      paddingHorizontal: 10,
      justifyContent: 'center',
    },

    title: {
      fontSize: 13,
      fontWeight: '900',
      color: c.text,
    },

    sub: {
      fontSize: 11,
      color: c.subText,
      marginTop: 2,
    },

    price: {
      fontSize: 12,
      fontWeight: '900',
      color: c.text,
      marginTop: 6,
    },

    /* RIGHT */
    right: {
      width: 56,
      justifyContent: 'space-between',
      alignItems: 'flex-end',
    },

    favBtn: {
      padding: 6,
    },

    bottomRight: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 10,
      paddingBottom: 2,
    },

    qty: {
      fontSize: 20,
      fontWeight: '900',
      color: c.text,
    },

    plus: {
      width: 28,
      height: 28,
      borderRadius: 14,
      backgroundColor: c.primary,
      alignItems: 'center',
      justifyContent: 'center',
    },
  });
