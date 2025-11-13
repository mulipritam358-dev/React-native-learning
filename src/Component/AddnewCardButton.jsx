import { View, Text, StyleSheet, TouchableOpacity } from 'react-native'
import React from 'react'
import Ionicons from '@expo/vector-icons/Ionicons';
const AddnewCardButton = () => {
  return (
    <TouchableOpacity style={{flexDirection: 'row', marginTop: 15, alignItems: 'center', justifyContent: 'center', borderWidth: 2, width: 360, height: 62, borderColor: '#F0F5FA', borderRadius: 10}}>
        <Ionicons name="add" size={26} color="#FF7622" />
      <Text style={{color: "#FF7622", fontWeight: 'bold', fontSize: 14}}>ADD NEW</Text>
    </TouchableOpacity>
  )
}

// w - 327; h - 62; rad - 10; text center ; jus center; back: FFFFFF; 

export default AddnewCardButton