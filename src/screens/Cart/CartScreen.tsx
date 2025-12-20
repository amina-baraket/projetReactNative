import React, { useMemo, useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Image } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import BottomTab from '../../components/BottomTab/BottomTab';
import CartItemCard, { CartItem } from '../../components/CartItemCard/CartItemCard';
import type { RootStackParamList } from '../../navigation/AppNavigator';

import { useTheme } from '../../theme/ThemeProvider';
import { makeStyles } from './styles';

type Props = NativeStackScreenProps<RootStackParamList, 'Cart'>;

const INIT: CartItem[] = [
  {
    id: 'c1',
    title: 'Coffee',
    subtitle: 'With Sugar',
    price: 50,
    image: require('../../assets/images/Cafe4.png'),
    size: 'Small',
    sugar: 'No Sugar',
    qty: 2,
    isFav: false,
  },
  {
    id: 'c2',
    title: 'Coffee',
    subtitle: 'With Sugar',
    price: 50,
    image: require('../../assets/images/Cafe4.png'),
    size: 'Small',
    sugar: 'No Sugar',
    qty: 2,
    isFav: false,
  },
];

const CartScreen: React.FC<Props> = ({ navigation }) => {
  const { c } = useTheme();
  const styles = makeStyles(c);

  const [items, setItems] = useState<CartItem[]>(INIT);

  const subtotal = useMemo(() => items.reduce((s, it) => s + it.price * it.qty, 0), [items]);
  const discount = 25;
  const total = Math.max(subtotal - discount, 0);

  const inc = (id: string) => {
    setItems((prev) => prev.map((it) => (it.id === id ? { ...it, qty: it.qty + 1 } : it)));
  };

  const toggleFav = (id: string) => {
    setItems((prev) => prev.map((it) => (it.id === id ? { ...it, isFav: !it.isFav } : it)));
  };

  return (
    <View style={styles.screen}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>Cart</Text>

        {items.map((it) => (
          <CartItemCard
            key={it.id}
            item={it}
            onInc={() => inc(it.id)}
            onToggleFav={() => toggleFav(it.id)}
          />
        ))}

        <View style={styles.summary}>
          <View style={styles.row}>
            <Text style={styles.left}>Subtotal</Text>
            <Text style={styles.right}>Rp {subtotal}.000</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.left}>Discount</Text>
            <Text style={styles.right}>Rp {discount}.000</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.totalLeft}>Total</Text>
            <Text style={styles.totalRight}>Rp {total}.000</Text>
          </View>
        </View>

        <Text style={styles.paymentTitle}>Payment</Text>

        <View style={styles.payRow}>
          <View style={styles.payIconWrap}>
            <Image source={require('../../assets/images/visa.png')} style={styles.payIcon} />
          </View>
          <View style={styles.payIconWrap}>
            <Image source={require('../../assets/images/paypal.png')} style={styles.payIcon} />
          </View>
          <View style={styles.payIconWrap}>
            <Image source={require('../../assets/images/mastercard.png')} style={styles.payIcon} />
          </View>
        </View>

        <TouchableOpacity style={styles.buy} activeOpacity={0.9}>
          <Text style={styles.buyText}>Buy</Text>
        </TouchableOpacity>
      </ScrollView>

      <BottomTab
        active="cart"
        onChange={(t) => {
          if (t === 'home') navigation.replace('Home');
          if (t === 'fav') navigation.navigate('Favorite');
          if (t === 'profile') navigation.navigate('Profile');
        }}
      />
    </View>
  );
};

export default CartScreen;
