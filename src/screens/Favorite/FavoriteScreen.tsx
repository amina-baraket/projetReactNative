import React from 'react';
import { View, Text, FlatList } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import OfferCard from '../../components/OfferCard/OfferCard';
import BottomTab from '../../components/BottomTab/BottomTab';
import type { RootStackParamList } from '../../navigation/AppNavigator';
import { FAVORITES } from '../../store/favorites';

import { useTheme } from '../../theme/ThemeProvider';
import { makeStyles } from './styles';

type Props = NativeStackScreenProps<RootStackParamList, 'Favorite'>;

const FavoriteScreen: React.FC<Props> = ({ navigation }) => {
  const { c } = useTheme();
  const styles = makeStyles(c);

  return (
    <View style={styles.screen}>
      <Text style={styles.title}>Favorite</Text>

      <FlatList
        data={FAVORITES}
        keyExtractor={(item) => item.id}
        numColumns={2}
        columnWrapperStyle={styles.row}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <OfferCard
            item={item}
            isFavorite
            onToggleFavorite={() => {}}
            onPress={() => navigation.navigate('Detail', { item })}
            onPressAdd={() => {}}
            cardStyle={styles.card} // ✅ هنا نتحكم في العرض (و bg)
          />
        )}
      />

      <BottomTab
        active="fav"
        onChange={(t) => {
          if (t === 'home') navigation.replace('Home');
          if (t === 'cart') navigation.navigate('Cart');
          if (t === 'profile') navigation.navigate('Profile');
        }}
      />
    </View>
  );
};

export default FavoriteScreen;
