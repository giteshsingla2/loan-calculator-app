import { useNavigation } from '@react-navigation/native';
import { useEffect } from 'react';
import { Text, View } from 'react-native';
import useAppStore from '../store/useAppStore';

const SplashScreen = () => {
  const navigation = useNavigation();
  const { hydrate } = useAppStore();

  useEffect(() => {
    const initialize = async () => {
      await hydrate();
      // Navigate after a delay
      setTimeout(() => {
        navigation.replace('LanguageSelect');
      }, 2000);
    };

    initialize();
  }, [navigation, hydrate]);

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text>FinCal</Text>
    </View>
  );
};

export default SplashScreen;
