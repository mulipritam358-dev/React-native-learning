import { View, Text, StyleSheet } from "react-native";
import React from "react";
import UserAvatar from "../Component/UserAvatar";
import BackButton from "../Component/BackButton";
import { vs, s } from "react-native-size-matters";
import SentButton from "../Component/SentButton";
import SocialCircle from "../Component/SocialCircle";
import SocialSection from "../Component/SocialSection";
import AntDesign from '@expo/vector-icons/AntDesign';
const ContactUsScreen = () => {
  return (
    <View style={{ marginTop: vs(50), paddingHorizontal: s(17) }}>
      <View style={style.header}>
        <BackButton />
        <UserAvatar />
      </View>
      {/* <View style={{position: 'relative', top: 125, left: 17}}>
      </View> */}

      <Text style={style.contactUsHeading}>Contact Us</Text>
      <View style={style.socialContainer}>
        <Text style={style.socialMediaText}>Social Media Platform</Text>
        <SocialSection iconname="whats-app" name={"whatsapp"} size={s(25)} color="#178AD9" />
        <SocialSection iconname="twitter" name={"twitter"} size={s(25)} color={"#178AD9"}/>
        <SocialSection iconname="instagram" name={"instagram"} size={s(25)} color={"#178AD9"} />
        <SocialSection iconname="snapchat" name={"Snap Chat"} size={s(25)} color={"#178AD9"} /> 
        <SocialSection iconname="tik-tok" name={"Tik Tok"} size={s(25)} color={"#178AD9"} />
      </View>
    </View>
  );
};

const style = StyleSheet.create({
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  socialContainer: {
    backgroundColor: "#F5F5FA",
    borderRadius: s(14),
    paddingHorizontal: s(14),
    paddingVertical: s(20),
  },

  socialMediaText: {
    color: "#000000",
    fontSize: s(16),
    fontWeight: "semibold",
    fontFamily: "IBM Plex Sans Arabic",
  },

  contactUsHeading: {
    color: "#000000",
    fontSize: s(25),
    marginBottom: vs(20),
    fontWeight: "semibold",
    marginTop: vs(20),
    marginStart: s(14),
  },
});
export default ContactUsScreen;
