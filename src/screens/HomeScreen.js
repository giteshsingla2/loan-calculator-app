import { useNavigation } from '@react-navigation/native';
import { Briefcase, CandlestickChart, Car, Home as HomeIcon, Landmark, PiggyBank } from 'lucide-react-native';
import { styled } from 'nativewind';
import { useTranslation } from 'react-i18next';
import { FlatList, ScrollView, Text, View } from 'react-native';

const StyledView = styled(View);
const StyledText = styled(Text);
const StyledScrollView = styled(ScrollView);

import CategoryCard from '../components/CategoryCard';

const loans = [
  { id: 'personal', title: 'Personal Loan', icon: <Landmark color="#024731" size={32} /> },
  { id: 'business', title: 'Business Loan', icon: <Briefcase color="#024731" size={32} /> },
  { id: 'mortgage', title: 'Mortgage', icon: <HomeIcon color="#024731" size={32} /> },
  { id: 'car', title: 'Car Loan', icon: <Car color="#024731" size={32} /> },
];

const investments = [
  { id: 'fd', title: 'Fixed Deposit', icon: <PiggyBank color="#024731" size={32} /> },
  { id: 'rd', title: 'Recurring Deposit', icon: <CandlestickChart color="#024731" size={32} /> },
];

const HomeScreen = () => {
  const { t } = useTranslation();
  const navigation = useNavigation();

  return (
    <StyledScrollView className="flex-1 bg-background">
      <StyledView className="p-5">
        <StyledText className="text-2xl font-bold text-primary mb-5">{t('home.greeting')}</StyledText>
        
        <StyledText className="text-xl font-bold text-primary mb-3">Loans</StyledText>
        <FlatList
          data={loans}
          renderItem={({ item }) => (
            <CategoryCard 
              icon={item.icon} 
              title={item.title} 
              onPress={() => item.id === 'personal' && navigation.navigate('PersonalLoan')}
            />
          )}
          keyExtractor={item => item.id}
          numColumns={2}
          scrollEnabled={false}
        />

        <StyledText className="text-xl font-bold text-primary mt-5 mb-3">Investments</StyledText>
        <FlatList
          data={investments}
          renderItem={({ item }) => <CategoryCard icon={item.icon} title={item.title} />}
          keyExtractor={item => item.id}
          numColumns={2}
          scrollEnabled={false}
        />
      </StyledView>
    </StyledScrollView>
  );
};

export default HomeScreen;
