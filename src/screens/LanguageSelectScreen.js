import { useNavigation } from '@react-navigation/native';
import { styled } from 'nativewind';
import { FlatList, Text, TouchableOpacity, View } from 'react-native';
import useAppStore from '../store/useAppStore';

const StyledView = styled(View);
const StyledText = styled(Text);
const StyledTouchableOpacity = styled(TouchableOpacity);

const languages = [
  { code: 'en', name: 'English' },
  { code: 'es', name: 'Español' },
  { code: 'fr', name: 'Français' },
  { code: 'de', name: 'Deutsch' },
  { code: 'hi', name: 'हिन्दी' },
  { code: 'pt', name: 'Português' },
  { code: 'ru', name: 'Русский' },
  { code: 'zh', name: '中文' },
];

const LanguageSelectScreen = () => {
  const navigation = useNavigation();
  const { setLanguage } = useAppStore();

  const handleSelectLanguage = (lang) => {
    setLanguage(lang);
    navigation.navigate('Onboarding');
  };

  return (
    <StyledView className="flex-1 items-center justify-center bg-background p-5">
      <StyledText className="text-2xl font-bold text-primary mb-10">Select a Language</StyledText>
      <FlatList
        data={languages}
        keyExtractor={(item) => item.code}
        renderItem={({ item }) => (
          <StyledTouchableOpacity
            className="w-full bg-card p-4 rounded-lg mb-4 border border-gray-200"
            onPress={() => handleSelectLanguage(item.code)}
          >
            <StyledText className="text-lg text-text-primary">{item.name}</StyledText>
          </StyledTouchableOpacity>
        )}
        style={{ width: '100%' }}
      />
    </StyledView>
  );
};

export default LanguageSelectScreen;
