import { View, Text, StyleSheet } from "react-native";
import React from "react";
import SocialCircle from "./SocialCircle";
import SentButton from "./SentButton";
import { s, vs } from "react-native-size-matters";

const SocialSection = ({ iconname, name, size, color}) => {
  return (
    <View style={styles.container}>
      <SocialCircle size={size} color={color} iconname={iconname} />
      <Text style={styles.text}>{name}</Text>
      <SentButton />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderBottomWidth: 1,
    borderBottomColor: "#E4E6E8",
    paddingVertical: vs(15),
  },

  text: {
    marginStart: s(14),
    flex: 1,
    color: "#8083A3",
    fontSize: s(12),
  },
});
export default SocialSection;
