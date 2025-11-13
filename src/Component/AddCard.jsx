import { View, Text, StyleSheet } from "react-native";
import React from "react";
import { s, vs } from "react-native-size-matters";
import { AddCardIcon } from "../assets/Icons";

const AddCard = () => {
  return (
    <View style={style.addPaymentCardComponent}>
      <AddCardIcon style={style.addPaymentCardIcon} />
      <Text style={style.AddPaymentCardHeading}>No master card added</Text>

      <View style={style.addPaymentCardInstruction}>
        <Text style={style.addPaymentCardOption}>
          You can add a mastercard and save it for later
        </Text>
      </View>
    </View>
  );
};

const style = StyleSheet.create({
  addPaymentCardComponent: {
    marginTop: vs(25),
    backgroundColor: "#F7F8F9",
    height: 257,
    width: 360,
    alignItems: "center",
    borderRadius: s(10),
  },

  addPaymentCardIcon: {
    marginTop: vs(30),
    // width: s(169),
    // height: s(107),
    // marginLeft: s(30)
  },

  AddPaymentCardHeading: {
    marginTop: vs(10),
    color: "#32343E",
    fontWeight: "bold",
    fontSize: s(15),
    marginBottom: vs(5),
  },

  addPaymentCardInstruction: {
    height: 61,
    width: 266,
  },

  addPaymentCardOption: {
    textAlign: "center",
    color: "#2D2D2D",
    fontFamily: "sen",
    paddingTop: 0,
    padding: 15,
    fontSize: 15,
    letterSpacing: 0.5,
  },
});

export default AddCard;
