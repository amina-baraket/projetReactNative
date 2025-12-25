import React from 'react';
import { ThemeProvider } from './src/theme/ThemeProvider';
import { AuthProvider } from './src/theme/AuthContext';
import AppNavigator from './src/navigation/AppNavigator';

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <AppNavigator />
      </AuthProvider>
    </ThemeProvider>
  );
}
