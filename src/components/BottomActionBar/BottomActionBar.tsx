import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { useTheme } from '../../theme/ThemeProvider';
import { makeStyles } from './styles';

type Props = {
  price: number;
  onAdd: () => void;
};

const BottomActionBar: React.FC<Props> = ({ price, onAdd }) => {
  const { c } = useTheme();
  const styles = makeStyles(c);

  return (
    <View style={styles.wrap}>
      <TouchableOpacity style={styles.btn} onPress={onAdd} activeOpacity={0.9}>
        <Text style={styles.btnText}>Add to cart</Text>
        <View style={styles.divider} />
        <Text style={styles.price}>Rp {price}.000</Text>
      </TouchableOpacity>
    </View>
  );
};

export default BottomActionBar;
