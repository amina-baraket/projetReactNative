import React, { useMemo, useState } from 'react';
import { View, Text, FlatList, ScrollView } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import HomeHeader from '../../components/Header/HomeHeader';
import SearchBar from '../../components/SearchBar/SearchBar';
import CategoryPills from '../../components/CategoryPills/CategoryPills';
import CoffeeCard, { CoffeeItem } from '../../components/CoffeeCard/CoffeeCard';
import OfferCard from '../../components/OfferCard/OfferCard';
import BottomTab from '../../components/BottomTab/BottomTab';

import { RootStackParamList } from '../../navigation/types';
import { useTheme } from '../../theme/ThemeProvider';
import { useAuth } from '../../theme/AuthContext';
import { makeStyles } from './styles';

type Props = NativeStackScreenProps<RootStackParamList, 'Home'>;

const CATEGORIES = ['Cappuccino', 'Coffee', 'Espresso', 'Latte'];

const DATA: CoffeeItem[] = [
  {
    id: '1',
    title: 'Cappuccino',
    subtitle: 'With Sugar',
    price: 50,
    rating: 4.8,
    image: require('../../assets/images/Cafe1.png'),
  },
  {
    id: '2',
    title: 'Cappuccino',
    subtitle: 'With Sugar',
    price: 50,
    rating: 4.8,
    image: require('../../assets/images/Cafe2.png'),
  },
  {
    id: '3',
    title: 'Espresso',
    subtitle: 'Double Shot',
    price: 45,
    rating: 4.9,
    image: require('../../assets/images/Cafe1.png'),
  },
];

const OFFERS: CoffeeItem[] = [
  {
    id: 'o1',
    title: 'Coffee',
    subtitle: 'With Sugar',
    price: 50,
    rating: 4.8,
    image: require('../../assets/images/Cafe4.png'),
  },
  {
    id: 'o2',
    title: 'Cappuccino',
    subtitle: 'With Sugar',
    price: 50,
    rating: 4.8,
    image: require('../../assets/images/Cafe3.png'),
  },
];

const HomeScreen: React.FC<Props> = ({ navigation }) => {
  const { c } = useTheme();
  const { user } = useAuth();
  const styles = makeStyles(c);

  const [activeCat, setActiveCat] = useState('Cappuccino');
  const [favorites, setFavorites] = useState<Record<string, boolean>>({});

  const filtered = useMemo(() => DATA, [activeCat]);

  const toggleFav = (id: string) => {
    setFavorites((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <View style={styles.screen}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <HomeHeader
          location="Jakarta, Indonesia"
          greeting="Good morning,"
          name={user?.name || "User"}
          avatar={require('../../assets/images/avatar.png')}
          onPressNotification={() => { }}
        />

        <SearchBar placeholder="Search Coffee ..." onFilterPress={() => { }} />

        <Text style={styles.sectionTitle}>Categories</Text>
        <CategoryPills items={CATEGORIES} active={activeCat} onChange={setActiveCat} />

        <FlatList
          data={filtered}
          keyExtractor={(item) => item.id}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.cardsRow}
          renderItem={({ item }) => (
            <CoffeeCard
              item={item}
              onPress={() => navigation.navigate('Detail', { item })}
              onPressAdd={() => { }}
            />
          )}
        />

        <Text style={[styles.sectionTitle, { marginTop: 16 }]}>Special Offer</Text>

        <View style={styles.offersGrid}>
          {OFFERS.map((it) => (
            <OfferCard
              key={it.id}
              item={it}
              isFavorite={!!favorites[it.id]}
              onToggleFavorite={() => toggleFav(it.id)}
              onPressAdd={() => { }}
              onPress={() => navigation.navigate('Detail', { item: it })}
            />
          ))}
        </View>
      </ScrollView>

      <BottomTab
        active="home"
        onChange={(t) => {
          if (t === 'fav') navigation.navigate('Favorite');
          if (t === 'cart') navigation.navigate('Cart');
          if (t === 'profile') navigation.navigate('Profile');
        }}
      />
    </View>
  );
};

export default HomeScreen;
