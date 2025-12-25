import React from 'react';
import {
  View,
  Text,
  Image,
  ImageBackground,
  Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import { styles } from './styles';
import PrimaryButton from '../../components/Button/PrimaryButton';
import { RootStackParamList } from '../../navigation/types';

const { height } = Dimensions.get('window');

type Props = NativeStackScreenProps<RootStackParamList, 'Welcome'>;

const WelcomeScreen: React.FC<Props> = ({ navigation }) => {
  return (
    <ImageBackground
      source={require('../../assets/images/coffee-pattern.png')}
      style={styles.background}
      resizeMode="cover"
    >
      <SafeAreaView style={styles.safe}>
        <View style={styles.imageWrapper}>
          <Image
            source={require('../../assets/images/coffee-bag.png')}
            style={[styles.image, { height: height * 0.38 }]}
            resizeMode="contain"
          />
        </View>

        <View style={styles.content}>
          <Text style={styles.title}>
            Coffee so good,{'\n'}your taste buds will love it
          </Text>

          <Text style={styles.subtitle}>
            The best grain, the finest roast,{'\n'}the most powerful flavor.
          </Text>

          <PrimaryButton
            title="Get started"
            containerStyle={styles.button}
            onPress={() => navigation.navigate('Login')}
          />
        </View>
      </SafeAreaView>
    </ImageBackground>
  );
};

export default WelcomeScreen;
