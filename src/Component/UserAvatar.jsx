import { View, Text, Image, StyleSheet } from "react-native";
import React from "react";
import {s} from 'react-native-size-matters'
const UserAvatar = () => {
  return (
    <View>
      <Image
        source={require("../assets/profilePhoto.png")}
        style={styles.avatar}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  avatar: {
    height: s(40),
    width: s(40),
    // marginTop: s(50),
    borderRadius: s(20),
  },
});
export default UserAvatar;
