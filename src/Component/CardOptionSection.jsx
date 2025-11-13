import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import React from "react";
import FontAwesome6 from '@expo/vector-icons/FontAwesome6';
import { CashCard, SelectedIcon } from "../assets/Icons";
import { s, vs } from "react-native-size-matters";
const CardOptionSection = ({ isSelected = false, title, icon, onPress }) => {
  return (
    <TouchableOpacity onPress={onPress} style={{ width: s(85), height: s(72) }}>
      {isSelected && (
        <View style={style.checkmarkContainer}>
          <FontAwesome6 name="check" size={s(15)} style={style.checkmark} color="#FFFFFF" />
        </View>
      )}
      <View style={[style.CashCard, isSelected && style.selectedCardStyle]}>
        {icon}
        {/* <SelectedIcon style={style.selectedIcon} /> */}
      </View>
      <Text style={{ textAlign: "center", marginTop: s(4), color: "#464E57" }}>
        {title}
      </Text>
      {/* <Text>CardOptionSection</Text> */}
    </TouchableOpacity>
  );
};

const style = StyleSheet.create({
  CashCard: {
    width: s(85),
    borderRadius: s(10),
    backgroundColor: "#F0F5FA",
    height: s(72),
    justifyContent: "center",
    alignItems: "center",
  },

  selectedCardStyle: {
    backgroundColor: "#FFFFFF",
    borderWidth: 2,
    borderColor: "#FF7622",
    // borderColor "#FF7622"
  },

  checkmarkContainer: {
    height: s(24),
    width: s(24),
    borderRadius: s(12),
    borderWidth: 2,
    borderColor: "#FFFFFF",
    backgroundColor: "#FF7622",
    position: "absolute",
    top: s(-8),
    right: s(-8),
    zIndex: 1,
    alignItems: "center",
    justifyContent: "center",
  },

  selectedIcon: {
    // position: "absolute",
    height: s(20),
    // color: "#FF7622",
    width: s(20),
  },
});
export default CardOptionSection;
