import { View, Text, StyleSheet } from "react-native";
import React from "react";
import { s, vs } from "react-native-size-matters";
import BackButton from "../Component/BackButton";
import CardOptionSection from "../Component/CardOptionSection";
import PaymentList from "../Component/PaymentList";
import AddCard from "../Component/AddCard";
import AddnewCardButton from "../Component/AddnewCardButton";
import TotalPaymrnt from "../Component/TotalPaymrnt";
const PaymentScreen = () => {
  return (
    <View style={style.mainContainer}>
      <View style={{ flexDirection: "row", marginBottom: vs(37) }}>
        <BackButton />
        <Text style={style.paymrntScreenHeading}>Payment</Text>
      </View>

      <PaymentList />

      <AddCard />

      <AddnewCardButton />

      <TotalPaymrnt />
    </View>
  );
};

export default PaymentScreen;

const style = StyleSheet.create({
  mainContainer: {
    flex: 1,
    paddingTop: vs(50),
    paddingHorizontal: s(24),
  },

  paymrntScreenHeading: {
    color: "#181C2E",
    marginStart: s(18),
    fontSize: s(17),
  },
});
