import { StyleSheet, Dimensions } from 'react-native';
import type { ThemeColors } from '../../theme/colors';

const { width } = Dimensions.get('window');
const GAP = 14;

export const makeStyles = (c: ThemeColors) => {
  const CARD_W = (width - 20 * 2 - GAP) / 2;

  return StyleSheet.create({
    screen: {
      flex: 1,
      backgroundColor: c.bg,
      paddingTop: 20,
    },

    title: {
      fontSize: 22,
      fontWeight: '800',
      color: c.text,
      paddingHorizontal: 20,
      marginBottom: 14,
    },

    listContent: {
      paddingHorizontal: 20,
      paddingBottom: 140, // space for bottom tab
    },

    row: {
      justifyContent: 'space-between',
      marginBottom: GAP,
    },

    // ✅ العرض مضبوط لكل كارت
    card: {
      width: CARD_W,
      backgroundColor: c.card, // (OfferCard يستعمل cardStyle)
    },
  });
};
