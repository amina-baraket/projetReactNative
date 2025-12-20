import React from 'react';
import { View, Text, Image, TouchableOpacity, ImageSourcePropType } from 'react-native';
import { styles } from './styles';

export type CoffeeItem = {
  id: string;
  title: string;
  subtitle: string;
  price: number;
  image: any;
  rating?: number;
};


type Props = {
  item: CoffeeItem;
  onPress?: () => void;
  onPressAdd?: () => void;
};

const CoffeeCard: React.FC<Props> = ({ item, onPress, onPressAdd }) => {
  return (
    <TouchableOpacity style={styles.card} activeOpacity={0.9} onPress={onPress}>
      <Image source={item.image} style={styles.image} />
      <Text style={styles.title}>{item.title}</Text>
      <Text style={styles.sub}>{item.subtitle}</Text>

      <View style={styles.bottom}>
        <Text style={styles.price}>Rp{item.price}.000</Text>
        <TouchableOpacity style={styles.add} onPress={onPressAdd} activeOpacity={0.85}>
          <Text style={styles.addText}>+</Text>
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );
};

export default CoffeeCard;
