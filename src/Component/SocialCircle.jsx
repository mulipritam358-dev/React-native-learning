import { View, Text, TouchableOpacity, StyleSheet } from 'react-native'
import React from 'react'
import { s } from 'react-native-size-matters'
import SendIcons from '../assets/Icons'
import FontAwesome from '@expo/vector-icons/FontAwesome';
import AntDesign from '@expo/vector-icons/AntDesign';

const SocialCircle = ({ size, color, iconname}) => {
  return (
    <View style={style.circle}>
      {
        iconname !== "snapchat" && <AntDesign name={iconname} size={size} color={color} /> 
      }
      {
        iconname === "snapchat" && <FontAwesome name={iconname} size={size} color={color} />
      }
    </View>
  )
}

// color: #178AD9, widht: 22, height: 22

const style = StyleSheet.create({
    circle: {
        height: s(40),
        width: s(40),
        borderRadius: s(20),
        // backgroundColor: '#1077AF',
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#ffffff',
        borderColor: "#E4E6E8"
    }
})
export default SocialCircle