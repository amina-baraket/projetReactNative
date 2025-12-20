import React from 'react';
import { View, Text, Image, TouchableOpacity } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';

import { useTheme } from '../../theme/ThemeProvider';
import { makeStyles } from './styles';

export type CartItem = {
  id: string;
  title: string;
  subtitle: string;
  price: number;
  image: any;
  size: string;
  sugar: string;
  qty: number;
  isFav?: boolean;
};

type Props = {
  item: CartItem;
  onToggleFav?: () => void;
  onInc?: () => void;
};

const CartItemCard: React.FC<Props> = ({ item, onToggleFav, onInc }) => {
  const { c } = useTheme();
  const styles = makeStyles(c);

  return (
    <View style={styles.card}>
      {/* LEFT : image + meta */}
      <View style={styles.left}>
        <Image source={item.image} style={styles.image} />

        <View style={styles.metaBox}>
          <Text style={styles.meta}>
            Cap Size: <Text style={styles.metaBold}>{item.size}</Text>
          </Text>
          <Text style={styles.meta}>
            Level Sugar: <Text style={styles.metaBold}>{item.sugar}</Text>
          </Text>
        </View>
      </View>

      {/* MIDDLE : title + price */}
      <View style={styles.mid}>
        <Text style={styles.title}>{item.title}</Text>
        <Text style={styles.sub}>{item.subtitle}</Text>
        <Text style={styles.price}>Rp{item.price}.000</Text>
      </View>

      {/* RIGHT : fav + qty + plus */}
      <View style={styles.right}>
        <TouchableOpacity onPress={onToggleFav} style={styles.favBtn}>
          <Ionicons
            name={item.isFav ? 'heart' : 'heart-outline'}
            size={16}
            color={c.danger}
          />
        </TouchableOpacity>

        <View style={styles.bottomRight}>
          <Text style={styles.qty}>{item.qty}</Text>
          <TouchableOpacity style={styles.plus} onPress={onInc}>
            <Ionicons name="add" size={18} color="#FFF" />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

export default CartItemCard;
