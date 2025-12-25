import { StyleSheet } from 'react-native';
import type { ThemeColors } from '../../theme/colors';

export const makeStyles = (c: ThemeColors) =>
  StyleSheet.create({
    screen: { 
      flex: 1,
      backgroundColor: c.bg },

    content: {
      paddingHorizontal: 20,
      paddingTop: 14,
      paddingBottom: 140, // space for BottomTab
    },

    sectionTitle: {
      fontSize: 16,
      fontWeight: '700',
      color: c.text,
      marginTop: 16,
      marginBottom: 10,
    },

    cardsRow: { paddingRight: 20 },

    offersGrid: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      justifyContent: 'space-between',
      gap: 14,
      marginTop: 10,
    },
  });
