import React from 'react';
import { TouchableOpacity, Text, ViewStyle, ActivityIndicator } from 'react-native';
import { useTheme } from '../../theme/ThemeProvider';
import { makeStyles } from './styles';

type Props = {
  title: string;
  onPress?: () => void;
  containerStyle?: ViewStyle;
  loading?: boolean;
  disabled?: boolean;
};

const PrimaryButton: React.FC<Props> = ({
  title,
  onPress,
  containerStyle,
  loading = false,
  disabled = false
}) => {
  const { c } = useTheme();
  const styles = makeStyles(c);

  const isDisabled = disabled || loading;

  return (
    <TouchableOpacity
      style={[
        styles.btn,
        containerStyle,
        isDisabled && styles.disabledBtn
      ]}
      onPress={isDisabled ? undefined : onPress}
      activeOpacity={isDisabled ? 1 : 0.9}
    >
      {loading ? (
        <ActivityIndicator size="small" color={c.text} />
      ) : (
        <Text style={[styles.text, isDisabled && styles.disabledText]}>
          {title}
        </Text>
      )}
    </TouchableOpacity>
  );
};

export default PrimaryButton;
