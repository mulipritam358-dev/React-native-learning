import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import IntroScreen from './src/screens/IntroScreen';
import UserAvatar from './src/Component/UserAvatar';
import ContactUsScreen from './src/screens/ContactUsScreen';
import HomeScreen from './src/screens/HomeScreen';
import PaymentScreen from './src/screens/PaymentScreen';
import Signup from './src/UI2/Auth/Signup';

export default function App() {
  return (
    // <IntroScreen />
    // <UserAvatar />

    // <ContactUsScreen />

    // <HomeScreen />

    // <PaymentScreen />

    <Signup />
  );
}