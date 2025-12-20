import React from 'react';
import { View, TextInput, TouchableOpacity } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';

import { useTheme } from '../../theme/ThemeProvider';
import { makeStyles } from './styles';

type Props = {
  placeholder?: string;
  onFilterPress?: () => void;
};

const SearchBar: React.FC<Props> = ({ placeholder, onFilterPress }) => {
  const { c } = useTheme();
  const styles = makeStyles(c);

  return (
    <View style={styles.container}>
      <Ionicons
        name="search-outline"
        size={20}
        color={c.subText}
        style={styles.searchIcon}
      />

      <TextInput
        placeholder={placeholder ?? 'Search'}
        placeholderTextColor={c.subText}
        style={styles.input}
      />

      <TouchableOpacity
        style={styles.filter}
        onPress={onFilterPress}
        activeOpacity={0.85}
      >
        <Ionicons name="options-outline" size={18} color="#FFFFFF" />
      </TouchableOpacity>
    </View>
  );
};

export default SearchBar;
