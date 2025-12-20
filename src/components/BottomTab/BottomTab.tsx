import React from 'react';
import { View, TouchableOpacity } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';

import { useTheme } from '../../theme/ThemeProvider';
import { makeStyles } from './styles';

type Tab = 'home' | 'fav' | 'cart' | 'profile';

type Props = {
  active: Tab;
  onChange: (t: Tab) => void;
};

const BottomTab: React.FC<Props> = ({ active, onChange }) => {
  const { c } = useTheme();
  const styles = makeStyles(c);

  const icon = (name: string, tab: Tab) => (
    <Ionicons
      name={name}
      size={26}
      color={active === tab ? c.primary : c.subText}
    />
  );

  return (
    <View style={styles.root}>
      <TouchableOpacity onPress={() => onChange('home')} style={styles.item}>
        {icon(active === 'home' ? 'home' : 'home-outline', 'home')}
      </TouchableOpacity>

      <TouchableOpacity onPress={() => onChange('fav')} style={styles.item}>
        {icon(active === 'fav' ? 'heart' : 'heart-outline', 'fav')}
      </TouchableOpacity>

      <TouchableOpacity onPress={() => onChange('cart')} style={styles.item}>
        {icon(active === 'cart' ? 'cart' : 'cart-outline', 'cart')}
      </TouchableOpacity>

      <TouchableOpacity onPress={() => onChange('profile')} style={styles.item}>
        {icon(active === 'profile' ? 'person' : 'person-outline', 'profile')}
      </TouchableOpacity>
    </View>
  );
};

export default BottomTab;
