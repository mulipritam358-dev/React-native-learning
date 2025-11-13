import {
  View,
  Text,
  FlatList,
  Image,
  TouchableOpacity,
  ImageBackground,
  Dimensions,
  StyleSheet,
} from "react-native";
import React from "react";
import { dummyData } from "../data";
import { s, vs } from "react-native-size-matters";
import FontAwesome from "@expo/vector-icons/FontAwesome";
const PhoneWidth = Dimensions.get("window").width;
const cardwidth = (PhoneWidth -s(10) *3 ) / 2;
const MediatationCard = () => {

  return (
       <ImageBackground
        style={styles.mediationcard}
        imageStyle={styles.image}
        source={require("../assets/Meditation/Mediation1.webp")}
      >
        <View style={styles.overlay} />

        <TouchableOpacity>
          <Text style={styles.livetext}>Live</Text>
        </TouchableOpacity>

        <View style={styles.cardContent}>
          <Text style={styles.cardtitle}>Meditation</Text>

          <View style={{ flexDirection: "row" }}>
            <FontAwesome name="video-camera" size={15} color="#4A8CFF" />

            <Text
              style={{ color: "#FFFFFF", fontSize: s(12), marginStart: s(7) }}
            >
              31st May
            </Text>
          </View>
        </View>
      </ImageBackground> 
    // </View>
  );
};

const styles = StyleSheet.create({
  mediationcard: {
    height: vs(161),
    width: cardwidth,
    overflow: "hidden",
    borderRadius: s(12),
  },

  image: {
    width: "100%",
    height: "100%",
    resizeMode: "cover",
    opacity: 0.7,
    borderRadius: s(12),
  },

  cardContent: {
    position: "absolute",
    left: s(10),
    bottom: s(10),
  },

  cardtitle: {
    color: "#ffffff",
    fontSize: s(12),
    fontWeight: "semibold",
  },

  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0, 0, 0, 0.40)",
  },

  livetext: {
    backgroundColor: "#E41111",
    color: "#ffffff",
    borderRadius: s(90),
    fontSize: s(11),
    fontWeight: "semibold",
    paddingHorizontal: s(8),
    paddingVertical: s(3),
    width: s(39),
    height: s(22),
    position: "absolute",
    top: s(7),
    right: s(10),
  },
});
export default MediatationCard;