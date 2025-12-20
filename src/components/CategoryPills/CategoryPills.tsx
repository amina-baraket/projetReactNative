import React from 'react';
import { ScrollView, TouchableOpacity, Text, Image } from 'react-native';
import { styles } from './styles';

type Props = {
  items: string[];
  active: string;
  onChange: (v: string) => void;
};

const CategoryPills: React.FC<Props> = ({ items, active, onChange }) => {
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.row}>
      {items.map((it) => {
        const isActive = it === active;
        return (
          <TouchableOpacity
            key={it}
            onPress={() => onChange(it)}
            activeOpacity={0.85}
            style={[styles.pill, isActive && styles.pillActive]}
          >
            <Image
              source={require('../../assets/images/gg_coffee.png')}
              style={[styles.catIcon, isActive && styles.catIconActive]}
            />
            <Text style={[styles.text, isActive && styles.textActive]}>{it}</Text>
          </TouchableOpacity>
        );
      })}
    </ScrollView>
  );
};

export default CategoryPills;
