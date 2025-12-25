import React from 'react';
import { View, Text, Image, TouchableOpacity } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import BottomTab from '../../components/BottomTab/BottomTab';
import type { RootStackParamList } from '../../navigation/types';

import { useTheme } from '../../theme/ThemeProvider';
import { useAuth } from '../../theme/AuthContext';
import { makeStyles } from './styles';

type Props = NativeStackScreenProps<RootStackParamList, 'Profile'>;

const ProfileScreen: React.FC<Props> = ({ navigation }) => {
  const { c, mode, toggle } = useTheme();
  const { user, logout } = useAuth();
  const styles = makeStyles(c); // ✅ مهم

  return (
    <View style={styles.screen}>
      <Text style={styles.title}>Profile</Text>

      <View style={styles.center}>
        <Image source={require('../../assets/images/avatar.png')} style={styles.avatar} />
        <Text style={styles.name}>{user?.name || 'User'}</Text>
        <Text style={styles.email}>{user?.email || 'user@email.com'}</Text>

        <View style={styles.card}>
          <View style={styles.row}>
            <Text style={styles.label}>Location</Text>
            <Text style={styles.value}>Jakarta, Indonesia</Text>
          </View>

          <View style={styles.row}>
            <Text style={styles.label}>Member</Text>
            <Text style={styles.value}>Gold</Text>
          </View>
        </View>

        <TouchableOpacity style={styles.btn} activeOpacity={0.9}>
          <Text style={styles.btnText}>Edit Profile</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.btn, styles.btnOutline]}
          activeOpacity={0.9}
          onPress={async () => {
            await logout();
            navigation.replace('Welcome');
          }}
        >
          <Text style={[styles.btnText, styles.btnOutlineText]}>Logout</Text>
        </TouchableOpacity>

        {/* Dark mode toggle */}
        <TouchableOpacity
          style={[styles.btn, styles.btnGhost]}
          onPress={toggle}
          activeOpacity={0.9}
        >
          <Text style={[styles.btnText, styles.btnGhostText]}>
            Switch to {mode === 'dark' ? 'Light' : 'Dark'} Mode
          </Text>
        </TouchableOpacity>
      </View>

      <BottomTab
        active="profile"
        onChange={(t) => {
          if (t === 'home') navigation.replace('Home');
          if (t === 'fav') navigation.navigate('Favorite');
          if (t === 'cart') navigation.navigate('Cart');
        }}
      />
    </View>
  );
};

export default ProfileScreen;
