import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  root: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
  },
  avatar: { width: 38, height: 38, borderRadius: 19 },
  center: { flex: 1, alignItems: 'center' },
  locationText: { fontSize: 12, color: '#2E2E2E', fontWeight: '600' },
  bell: {
    width: 38,
    height: 38,
    borderRadius: 12,
    backgroundColor: '#F6F6F6',
    alignItems: 'center',
    justifyContent: 'center',
  },
  icon: { width: 18, height: 18, resizeMode: 'contain' },
locationRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },

  greetingWrap: { width: '100%', marginTop: 10 },
  greeting: { fontSize: 14, color: '#2E2E2E', fontWeight: '600' },
  name: { fontWeight: '800' },
});
