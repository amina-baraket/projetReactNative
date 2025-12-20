import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  row: { gap: 10, paddingRight: 20, paddingBottom: 6 },

  // ✅ مثل Figma: أبيض + shadow خفيف
  pill: {
  flexDirection: 'row',
  alignItems: 'center',
  gap: 8,
  paddingHorizontal: 14,
  height: 36,
  borderRadius: 18,
  backgroundColor: '#FFFFFF',
  shadowColor: '#000',
  shadowOpacity: 0.12,
  shadowRadius: 12,
  shadowOffset: { width: 0, height: 6 },
  elevation: 4,
},

  pillActive: {
    backgroundColor: '#0C3B2E',
  },

  // ✅ icon صغير ثابت
  catIcon: {
    width: 16,
    height: 16,
    resizeMode: 'contain',
    opacity: 0.9,
  },
  // في active نخليها أوضح
  catIconActive: {
    opacity: 1,
  },

  text: { fontSize: 12, color: '#0C3B2E', fontWeight: '700' },
  textActive: { color: '#FFFFFF' },
});
