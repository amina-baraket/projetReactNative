import React from 'react';
import { View, Text, Image, TouchableOpacity, ImageSourcePropType } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { styles } from './styles';

type Props = {
  location: string;
  greeting: string;
  name: string;
  avatar: ImageSourcePropType;
  onPressNotification?: () => void;
};

const HomeHeader: React.FC<Props> = ({ location, greeting, name, avatar, onPressNotification }) => {
  return (
    <View style={styles.root}>
      <Image source={avatar} style={styles.avatar} />

      <View style={styles.center}>
        <View style={styles.locationRow}>
          <Ionicons name="location" size={14} color="#0C3B2E" />
          <Text style={styles.locationText}>{location}</Text>
        </View>
      </View>

      <TouchableOpacity style={styles.bell} onPress={onPressNotification} activeOpacity={0.8}>
        <Image source={require('../../assets/images/notiv.png')} style={styles.icon} />
      </TouchableOpacity>

      <View style={styles.greetingWrap}>
        <Text style={styles.greeting}>
          {greeting} <Text style={styles.name}>{name}</Text>
        </Text>
      </View>
    </View>
  );
};

export default HomeHeader;
