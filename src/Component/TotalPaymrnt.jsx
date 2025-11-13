import { View, Text, TouchableOpacity } from "react-native";
import React from "react";
import FontAwesome from "@expo/vector-icons/FontAwesome";

const TotalPaymrnt = () => {
  return (
    <View>
      <View style={{ marginTop: 100, flexDirection: "row" }}>
        <Text style={{ color: "#A0A5BA", fontSize: 14 }}>TotalPaymrnt: </Text>
        <View style={{ marginStart: 14 }}>
          <Text>
            <FontAwesome name="dollar" size={24} color="black" />{" "}
            <Text style={{ fontSize: 24 }}>96</Text>
          </Text>
        </View>
      </View>

      <TouchableOpacity
        style={{
          justifyContent: "center",
          alignItems: "center",
          backgroundColor: "#FF7622",
          width: 360,
          height: 62,
          marginTop: 28,
          borderRadius: 12,
        }}
      >
        <Text style={{color: "#FFFFFF", fontWeight: 'bold', fontSize: 14}}>PAY & CONFIRM</Text>
      </TouchableOpacity>
    </View>
  );
};

export default TotalPaymrnt;
