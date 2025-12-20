import React, { useState } from 'react';
import { View, Text, Image, TouchableOpacity, ScrollView } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import type { RootStackParamList } from '../../navigation/AppNavigator';
import { useTheme } from '../../theme/ThemeProvider';
import { makeStyles } from './styles';

import OptionChips from '../../components/OptionChips/OptionChips';
import BottomActionBar from '../../components/BottomActionBar/BottomActionBar';

type Props = NativeStackScreenProps<RootStackParamList, 'Detail'>;

const DetailScreen: React.FC<Props> = ({ navigation, route }) => {
  const { item } = route.params;

  const { c } = useTheme();
  const styles = makeStyles(c);

  const [size, setSize] = useState<'Small' | 'Medium' | 'Large'>('Small');
  const [sugar, setSugar] = useState<'No Sugar' | 'Low' | 'Medium'>('No Sugar');
  const [fav, setFav] = useState(false);

  return (
    <View style={styles.screen}>
      <View style={styles.top}>
        <Image source={item.image} style={styles.hero} />

        <TouchableOpacity style={styles.back} onPress={() => navigation.goBack()} activeOpacity={0.85}>
          <Ionicons name="chevron-back" size={20} color="#0C3B2E" />
        </TouchableOpacity>

        <TouchableOpacity style={styles.fav} onPress={() => setFav((p) => !p)} activeOpacity={0.85}>
          <Ionicons name={fav ? 'heart' : 'heart-outline'} size={18} color={fav ? '#E53935' : '#0C3B2E'} />
        </TouchableOpacity>

        <View style={styles.titleBlock}>
          <Text style={styles.title}>{item.title}</Text>
          <Text style={styles.sub}>{item.subtitle}</Text>
        </View>

        <View style={styles.ratingPill}>
          <Ionicons name="star" size={14} color="#FFFFFF" />
          <Text style={styles.ratingText}>{(item.rating ?? 4.8).toFixed(1)}</Text>
        </View>
      </View>

      <View style={styles.card}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.cardContent}
        >
          <OptionChips
            title="Cup Size"
            options={['Small', 'Medium', 'Large']}
            value={size}
            onChange={(v) => setSize(v as any)}
          />

          <OptionChips
            title="Level Sugar"
            options={['No Sugar', 'Low', 'Medium']}
            value={sugar}
            onChange={(v) => setSugar(v as any)}
          />

          <View style={styles.about}>
            <Text style={styles.aboutTitle}>About</Text>

            <Text style={styles.aboutText}>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore
              magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo
              consequat...
              <Text style={styles.readMore}> Read More</Text>
            </Text>
          </View>
        </ScrollView>
      </View>

      {/* ✅ لازم يكون آخر عنصر في الشاشة و فوق الكل */}
      <BottomActionBar price={item.price} onAdd={() => {}} />
    </View>
  );
};

export default DetailScreen;
