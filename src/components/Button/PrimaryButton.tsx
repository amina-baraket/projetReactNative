import React from 'react';
import { TouchableOpacity, Text, ViewStyle } from 'react-native';
import { useTheme } from '../../theme/ThemeProvider';
import { makeStyles } from './styles';

type Props = {
  title: string;
  onPress?: () => void;
  containerStyle?: ViewStyle;
};

const PrimaryButton: React.FC<Props> = ({ title, onPress, containerStyle }) => {
  const { c } = useTheme();
  const styles = makeStyles(c);

  return (
    <TouchableOpacity
      style={[styles.btn, containerStyle]}
      onPress={onPress}
      activeOpacity={0.9}
    >
      <Text style={styles.text}>{title}</Text>
    </TouchableOpacity>
  );
};

export default PrimaryButton;
