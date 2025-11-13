import { View, Text, StyleSheet, Image, SafeAreaViewBase } from 'react-native'
import React from 'react'
import FoodLogo from '../assets/FoodLogo'
import FoodLogoBotttom from '../assets/FoodLogoBotttom'
 
const IntroScreen = () => {
  return (
    <View style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>
         <FoodLogo /> 
         <FoodLogoBotttom style={styles.Sunimage} />
    </View>
  )
}


const styles = StyleSheet.create({
  Sunimage: {
    position: 'absolute',
    bottom: 0,
    right: 0,
  },
})
export default IntroScreen