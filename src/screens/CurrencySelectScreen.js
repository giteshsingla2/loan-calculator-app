import { useNavigation } from '@react-navigation/native';
import { styled } from 'nativewind';
import { useState } from 'react';
import { FlatList, Text, TextInput, TouchableOpacity, View } from 'react-native';
import useAppStore from '../store/useAppStore';

const StyledView = styled(View);
const StyledText = styled(Text);
const StyledTouchableOpacity = styled(TouchableOpacity);
const StyledTextInput = styled(TextInput);

const currencies = [
  { code: 'USD', name: 'United States Dollar' },
  { code: 'EUR', name: 'Euro' },
  { code: 'INR', name: 'Indian Rupee' },
  { code: 'GBP', name: 'British Pound' },
  { code: 'JPY', name: 'Japanese Yen' },
  { code: 'AUD', name: 'Australian Dollar' },
  { code: 'CAD', name: 'Canadian Dollar' },
  { code: 'CHF', name: 'Swiss Franc' },
];

const CurrencySelectScreen = () => {
  const navigation = useNavigation();
  const { setCurrency } = useAppStore();
  const [search, setSearch] = useState('');

  const handleSelectCurrency = (currency) => {
    setCurrency(currency);
    navigation.replace('Main');
  };

  const filteredCurrencies = currencies.filter(
    (c) =>
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.code.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <StyledView className="flex-1 bg-background p-5">
      <StyledText className="text-2xl font-bold text-primary mb-5 text-center">Select a Currency</StyledText>
      <StyledTextInput
        className="w-full bg-card p-4 rounded-lg mb-5 border border-gray-200 text-text-primary"
        placeholder="Search Currency..."
        placeholderTextColor="#9CA3AF"
        value={search}
        onChangeText={setSearch}
      />
      <FlatList
        data={filteredCurrencies}
        keyExtractor={(item) => item.code}
        renderItem={({ item }) => (
          <StyledTouchableOpacity
            className="w-full bg-card p-4 rounded-lg mb-4 border border-gray-200"
            onPress={() => handleSelectCurrency(item.code)}
          >
            <StyledText className="text-lg text-text-primary">{`${item.name} (${item.code})`}</StyledText>
          </StyledTouchableOpacity>
        )}
        style={{ width: '100%' }}
      />
    </StyledView>
  );
};

export default CurrencySelectScreen;
