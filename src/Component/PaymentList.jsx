import { View, Text, FlatList } from "react-native";
import React from "react";
import { CashCard } from "../assets/Icons";
import CardOptionSection from "./CardOptionSection";

const PaymentList = () => {

    const [selectedmethod, setselectedmethod] = React.useState("");
  const paymentMethod = [
    { label: "Cash", id: 1, icon: <CashCard /> },
    { label: "Visa", id: 2, icon: <CashCard /> },
    { label: "UPI", id: 3, icon: <CashCard /> },
    { label: "Net Banking", id: 4, icon: <CashCard /> },

    { label: "Net Banking", id: 5, icon: <CashCard /> },
];
  return (
    <View>
      <FlatList
        horizontal
        data={paymentMethod}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ gap: 10 }}
        renderItem={({ item }) => (
          <CardOptionSection title={item.label} icon={item.icon} onPress={() => setselectedmethod(item.label)} isSelected = {selectedmethod === item.label} />
        )}
      />
    </View>
  );
};

export default PaymentList;
