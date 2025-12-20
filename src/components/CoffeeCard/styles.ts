import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  card: {
    width: 165,
    borderRadius: 18,
    backgroundColor: '#FFFFFF',
    padding: 10,
    marginRight: 14,
    // ✅ مهم: ما تعملش overflow hidden هنا
    shadowColor: '#000',
    shadowOpacity: 0.12,
    shadowRadius: 14,
    shadowOffset: { width: 0, height: 8 },
    elevation: 5,
    marginBottom: 6, // ✅ يمنع القص من تحت
  },

  image: { width: '100%', height: 115, borderRadius: 16, marginBottom: 10 },

  title: { fontSize: 13, fontWeight: '800', color: '#1B1B1B' },
  sub: { fontSize: 11, color: '#7A7A7A', marginTop: 2 },

  bottom: {
  marginTop: 6,
  flexDirection: 'row',
  alignItems: 'center',
  justifyContent: 'space-between',
},


  // ✅ “Rp” تطلع شوية
  price: {
  fontSize: 13,
  fontWeight: '800',
  color: '#1B1B1B',
  marginTop: -6,   // ⬆️ نطلع السعر
},


  add: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#0C3B2E',
    alignItems: 'center',
    justifyContent: 'center',
  },
  addText: { color: '#FFFFFF', fontSize: 18, fontWeight: '800', lineHeight: 20 },
});
