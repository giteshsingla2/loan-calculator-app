import { useNavigation } from '@react-navigation/native';
import { styled } from 'nativewind';
import { useTranslation } from 'react-i18next';
import { Image, Text, View } from 'react-native';
import AppIntroSlider from 'react-native-app-intro-slider';

const StyledView = styled(View);
const StyledText = styled(Text);
const StyledImage = styled(Image);

const OnboardingScreen = () => {
  const navigation = useNavigation();
  const { t } = useTranslation();

  const slides = [
    {
      key: 'one',
      title: t('onboarding.title1'),
      text: t('onboarding.description1'),
      image: { uri: 'https://picsum.photos/400/400?random=1' },
    },
    {
      key: 'two',
      title: t('onboarding.title2'),
      text: t('onboarding.description2'),
      image: { uri: 'https://picsum.photos/400/400?random=2' },
    },
    {
      key: 'three',
      title: t('onboarding.title3'),
      text: t('onboarding.description3'),
      image: { uri: 'https://picsum.photos/400/400?random=3' },
    },
    {
      key: 'four',
      title: t('onboarding.title4'),
      text: t('onboarding.description4'),
      image: { uri: 'https://picsum.photos/400/400?random=4' },
    },
  ];

  const renderItem = ({ item }) => {
    return (
      <StyledView className="flex-1 items-center justify-center bg-background p-10">
        <StyledImage source={item.image} className="w-48 h-48 rounded-full mb-10" />
        <StyledText className="text-2xl font-bold text-primary text-center mb-4">{item.title}</StyledText>
        <StyledText className="text-lg text-text-secondary text-center">{item.text}</StyledText>
      </StyledView>
    );
  };

  const onDone = () => {
    navigation.replace('CurrencySelect');
  };

  return (
    <AppIntroSlider
      renderItem={renderItem}
      data={slides}
      onDone={onDone}
      activeDotStyle={{ backgroundColor: '#024731' }}
    />
  );
};

export default OnboardingScreen;
