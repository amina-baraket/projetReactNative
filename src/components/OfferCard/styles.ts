import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  card: {
    flex: 1,
    borderRadius: 18,
    backgroundColor: '#FFFFFF',
    padding: 10,
    shadowColor: '#000',
    shadowOpacity: 0.10,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 8 },
    elevation: 4,
  },

  image: { width: '100%', height: 120, borderRadius: 16, marginBottom: 8 },

  // ✅ favoris تحت الصورة
  favBelow: {
  position: 'absolute',
  right: 18,
  top: 128,        // ⬇️ كان 118 → نزلناه 10px
  width: 26,
  height: 26,
  borderRadius: 13,
  backgroundColor: '#FFFFFF',
  alignItems: 'center',
  justifyContent: 'center',
  shadowColor: '#000',
  shadowOpacity: 0.08,
  shadowRadius: 8,
  elevation: 2,
},


  title: { fontSize: 13, fontWeight: '800', color: '#1B1B1B', marginTop: 8 },
  sub: { fontSize: 11, color: '#7A7A7A', marginTop: 2 },

  bottom: { marginTop: 10, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },

  // ✅ Rp لفوق شوية
price: {
  fontSize: 12,
  fontWeight: '800',
  color: '#1B1B1B',
  marginTop: -6,   // ⬆️ نطلع السعر
},

  // ✅ + دائري
  add: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: '#0C3B2E',
    alignItems: 'center',
    justifyContent: 'center',
  },
  addText: { color: '#FFFFFF', fontSize: 18, fontWeight: '800', lineHeight: 20 },
});
