import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import PersonalLoanScreen from '../screens/calculators/PersonalLoanScreen';
import CurrencySelectScreen from '../screens/CurrencySelectScreen';
import LanguageSelectScreen from '../screens/LanguageSelectScreen';
import OnboardingScreen from '../screens/OnboardingScreen';
import SplashScreen from '../screens/SplashScreen';
import MainTabs from './MainTabs';

const Stack = createNativeStackNavigator();

const AppNavigator = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Splash" screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Splash" component={SplashScreen} />
        <Stack.Screen name="LanguageSelect" component={LanguageSelectScreen} />
        <Stack.Screen name="Onboarding" component={OnboardingScreen} />
        <Stack.Screen name="CurrencySelect" component={CurrencySelectScreen} />
        <Stack.Screen name="Main" component={MainTabs} />
        <Stack.Screen 
          name="PersonalLoan" 
          component={PersonalLoanScreen} 
          options={{ 
            headerShown: true, 
            title: 'Personal Loan Calculator',
            headerStyle: { backgroundColor: '#024731' },
            headerTintColor: '#FFFFFF',
            headerTitleStyle: { fontWeight: 'bold' },
          }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;
