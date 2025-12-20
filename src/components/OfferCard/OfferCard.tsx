import React from 'react';
import { ViewStyle,View, Text, Image, TouchableOpacity } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { styles } from './styles';
import type { CoffeeItem } from '../CoffeeCard/CoffeeCard';

type Props = {
  item: CoffeeItem;
  isFavorite?: boolean;
  onToggleFavorite?: () => void;
  onPressAdd?: () => void;
  onPress?: () => void;
  cardStyle?: ViewStyle; // ✅ جديد
};

const OfferCard: React.FC<Props> = ({
  item,
  isFavorite,
  onToggleFavorite,
  onPressAdd,
  onPress,
  cardStyle,
}) => {
  return (
    <TouchableOpacity style={[styles.card, cardStyle]} activeOpacity={0.9} onPress={onPress}>
      <Image source={item.image} style={styles.image} />

      <TouchableOpacity
        style={styles.favBelow}
        onPress={(e) => {
          e.stopPropagation();
          onToggleFavorite?.();
        }}
        activeOpacity={0.8}
      >
        <Ionicons name={isFavorite ? 'heart' : 'heart-outline'} size={18} color="#E53935" />
      </TouchableOpacity>

      <Text style={styles.title}>{item.title}</Text>
      <Text style={styles.sub}>{item.subtitle}</Text>

      <View style={styles.bottom}>
        <Text style={styles.price}>Rp{item.price}.000</Text>

        <TouchableOpacity
          style={styles.add}
          onPress={(e) => {
            e.stopPropagation();
            onPressAdd?.();
          }}
          activeOpacity={0.85}
        >
          <Text style={styles.addText}>+</Text>
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );
};

export default OfferCard;
