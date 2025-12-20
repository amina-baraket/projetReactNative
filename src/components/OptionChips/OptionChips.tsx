import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { useTheme } from '../../theme/ThemeProvider';
import { makeStyles } from './styles';

type Props = {
  title: string;
  options: string[];
  value: string;
  onChange: (v: string) => void;
};

const OptionChips: React.FC<Props> = ({ title, options, value, onChange }) => {
  const { c } = useTheme();
  const styles = makeStyles(c);

  return (
    <View style={styles.block}>
      <Text style={styles.title}>{title}</Text>
      <View style={styles.row}>
        {options.map((opt) => {
          const active = opt === value;
          return (
            <TouchableOpacity
              key={opt}
              style={[styles.chip, active && styles.chipActive]}
              activeOpacity={0.85}
              onPress={() => onChange(opt)}
            >
              <Text style={[styles.text, active && styles.textActive]}>{opt}</Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
};

export default OptionChips;
