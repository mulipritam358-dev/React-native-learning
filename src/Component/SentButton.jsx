import { View, Text, TouchableOpacity, StyleSheet } from 'react-native'
import React from 'react'
import { s } from 'react-native-size-matters'
import SendIcons from '../assets/Icons'

const SentButton = () => {
  return (
    <TouchableOpacity style={style.circle}>
      <SendIcons />
    </TouchableOpacity>
  )
}

const style = StyleSheet.create({
    circle: {
        height: s(40),
        width: s(40),
        borderRadius: s(20),
        backgroundColor: '#1077AF',
        justifyContent: 'center',
        alignItems: 'center',
    }
})
export default SentButton