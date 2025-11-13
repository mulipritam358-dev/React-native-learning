import { StyleSheet, View, Text, TouchableOpacity } from "react-native";
import React, { useState } from "react";
import { s, vs } from "react-native-size-matters";

const tabsArr = ["Live", "Recorded"];

const Active_BG = "#75563B";

const Active_Text = "#FFFFFF";
const Inactive_Text = "#2C2016";
const TopTabs = () => {
  const [Activetab, setActivetab] = useState("Live");

  // console.log("Activetab", Activetab);
  return (
    <View style={styles.container}>
      {tabsArr.map((item, index) => {
        // console.log(item);
        return (
          <TouchableOpacity key={index} style={[styles.tabButton, 
            Activetab === item ? { backgroundColor: Active_BG } : null
          ]} onPress={() =>setActivetab(item)}>
            <Text style={Activetab === item ? styles.activetext : styles.inactivetext}>
              {item}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#F5F5F4",
    borderRadius: s(12),
    height: vs(48),
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  tabButton: {
    height: vs(32),
    borderRadius: s(8),
    justifyContent: "center",
    alignItems: "center",
    width: "50%",
  },

  activetext: {
    color: Active_Text,
    fontSize: s(12),
    fontWeight: "bold",
  },

  inactivetext: {
    color: Inactive_Text,
    fontSize: s(12),
    fontWeight: "bold",
  }
});
export default TopTabs;
