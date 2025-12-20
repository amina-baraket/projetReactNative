import { StyleSheet, Dimensions } from 'react-native';
import type { ThemeColors } from '../../theme/colors';

const { height } = Dimensions.get('window');

export const makeStyles = (_c: ThemeColors) =>
  StyleSheet.create({
    screen: {
      flex: 1,
      backgroundColor: '#FFFFFF',
      position: 'relative', // ✅ مهم للـ absolute children
    },

    top: {
      height: height * 0.52,
      overflow: 'visible',
    },

    hero: {
      width: '100%',
      height: '100%',
      resizeMode: 'cover',
    },

    back: {
      position: 'absolute',
      left: 16,
      top: 16,
      width: 36,
      height: 36,
      borderRadius: 18,
      backgroundColor: '#FFFFFF',
      alignItems: 'center',
      justifyContent: 'center',
      shadowColor: '#000',
      shadowOpacity: 0.12,
      shadowRadius: 10,
      shadowOffset: { width: 0, height: 6 },
      elevation: 4,
      zIndex: 50,
    },

    fav: {
      position: 'absolute',
      right: 16,
      top: 16,
      width: 36,
      height: 36,
      borderRadius: 18,
      backgroundColor: '#FFFFFF',
      alignItems: 'center',
      justifyContent: 'center',
      shadowColor: '#000',
      shadowOpacity: 0.12,
      shadowRadius: 10,
      shadowOffset: { width: 0, height: 6 },
      elevation: 4,
      zIndex: 50,
    },

    titleBlock: {
      position: 'absolute',
      left: 18,
      right: 18,
      bottom: 44,
      zIndex: 40,
    },
    title: { fontSize: 30, fontWeight: '900', color: '#FFFFFF' },
    sub: {
      color: 'rgba(255,255,255,0.85)',
      fontSize: 12,
      fontWeight: '600',
      marginTop: -2,
    },

    ratingPill: {
      position: 'absolute',
      right: 18,
      bottom: 52,
      height: 28,
      paddingHorizontal: 10,
      borderRadius: 14,
      backgroundColor: 'rgba(197, 160, 113, 0.85)',
      flexDirection: 'row',
      alignItems: 'center',
      gap: 6,
      zIndex: 60,
      elevation: 30,
    },
    ratingText: { color: '#FFFFFF', fontWeight: '800', fontSize: 12 },

    card: {
      flex: 1,
      marginTop: -26,
      borderTopLeftRadius: 26,
      borderTopRightRadius: 26,
      backgroundColor: '#FFFFFF',
      paddingTop: 18,
      shadowColor: '#000',
      shadowOpacity: 0.10,
      shadowRadius: 16,
      shadowOffset: { width: 0, height: -4 },
      elevation: 8,
      zIndex: 10,
    },

    cardContent: {
      paddingHorizontal: 18,
      paddingBottom: 170, // ✅ مهم: مساحة للزر باش النص يكمل
    },

    about: { marginTop: 14 },
    aboutTitle: { fontSize: 13, fontWeight: '800', color: '#1B1B1B', marginBottom: 8 },
    aboutText: {
      fontSize: 12,
      color: '#7A7A7A',
      lineHeight: 18,
    },
    readMore: { color: '#0C3B2E', fontWeight: '800' },
  });
