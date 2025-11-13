import { View, Text, StyleSheet, TouchableOpacity, FlatList } from "react-native";
import React from "react";
import { s, vs } from "react-native-size-matters";
import TopTabs from "../Component/TopTabs";
import MediatationCard from "../Component/MediatationCard";
import { dummyData } from "../data";

const HomeScreen = () => {
  return (
    <>
      <View style={{ marginVertical: 70, marginHorizontal: 17 }}>
        <View style={{ height: 103 }}>
          <Text style={styles.mediationHeading}>Meditations</Text>
          <Text
            style={{ color: "#2C2016", fontSize: s(14), marginBottom: vs(16) }}
          >
            Lorem ipsum dolor sit, amet consectetur
          </Text>
          <TopTabs />
        </View>
      </View>

        <View style={{ marginHorizontal: 17 }}>
          {/* <MediatationCard /> */}


          <FlatList columnWrapperStyle={{
            
          }} showVerticalScrollIndicator={false} numColumns={2} data={dummyData} keyExtractor={(item) => item.id} renderItem={({ item }) => <MediatationCard />} />
        </View>
    </>
  );
};

const styles = StyleSheet.create({
  mediationHeading: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: vs(6),
    color: "#1D150F",
  },
});
export default HomeScreen;
