import { StyleSheet, Dimensions } from 'react-native';

const { width } = Dimensions.get('window');

export const styles = StyleSheet.create({
  background: {
    flex: 1,
    backgroundColor: '#D8B07E',
  },
  safe: {
    flex: 1,
  },

  imageWrapper: {
    flex: 1.1,
    alignItems: 'center',
    justifyContent: 'flex-end',
  },
  image: {
    width: width * 0.75,
    maxWidth: 320, // يمنعها تكبر أكثر من Figma
  },

  content: {
    flex: 0.9,
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingBottom: 32,
  },

  title: {
    fontSize: 28,
    fontWeight: '800',
    color: '#FFFFFF',
    textAlign: 'center',
    lineHeight: 36,
    marginBottom: 10,
    maxWidth: 280,
  },

  subtitle: {
    fontSize: 12,
    color: '#F2F2F2',
    textAlign: 'center',
    lineHeight: 18,
    marginBottom: 24,
    maxWidth: 260,
  },

  button: {
    backgroundColor: '#0C3B2E',
    width: '100%',
    maxWidth: 320, // كيما Figma
    height: 56,
    borderRadius: 24,
  },
});
