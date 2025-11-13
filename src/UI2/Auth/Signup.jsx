import { View, Text, TextInput, TouchableOpacity, Image } from "react-native";
import React, { useState } from "react";
import FontAwesome5 from "@expo/vector-icons/FontAwesome5";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
// import {GoogleIcon} from "../../assets/Icons";
// import GoogleIcon from "../../assets/Icons";

const Signup = () => {
  const [secure, setSecure] = useState(true);
  return (
    <View style={{ flex: 1, paddingLeft: 32, paddingTop: 63 }}>
      <View style={{ width: 185, height: 83 }}>
        <Text
          style={{ fontSize: 36, fontWeight: "bold", fontFamily: "Montserrat" }}
        >
          Welcome Back!
        </Text>
      </View>
      {/* Sign up link (touchable) */}
      <View style={{ width: 317, alignItems: 'center', marginTop: 20 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          <Text style={{ fontSize: 12, color: '#666' }}>Don't have an account? </Text>
          <TouchableOpacity
            onPress={() => {
              // TODO: navigate to SignUp / Register screen
            }}
            accessibilityLabel="Sign up"
          >
            <Text style={{ fontSize: 12, color: '#F83758', fontWeight: '600' }}>Sign up</Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={{ marginTop: 36 }}>
        <View style={{ width: 317, position: "relative" }}>
          <TextInput
            placeholder="Username or Email"
            style={{
              borderWidth: 1,
              borderColor: "#A8A8A9",
              width: 317,
              height: 55,
              borderRadius: 10,
              fontWeight: "medium",
              fontSize: 12,
              backgroundColor: "#F3F3F3",
              paddingLeft: 44, // leave space for the icon
            }}
          />
          <FontAwesome5
            name="user-alt"
            size={24}
            color="#626262"
            style={{ position: "absolute", left: 12, top: 12 }}
          />
        </View>
      </View>

      <View style={{ marginTop: 36 }}>
        <View style={{ width: 317, position: "relative" }}>
          <TextInput
            placeholder="Password"
            secureTextEntry={secure}
            style={{
              borderWidth: 1,
              borderColor: "#A8A8A9",
              width: 317,
              height: 55,
              borderRadius: 10,
              fontWeight: "medium",
              fontSize: 12,
              backgroundColor: "#F3F3F3",
              paddingLeft: 44, // leave space for the left icon
              paddingRight: 44, // leave space for the right eye icon
            }}
          />
          <MaterialIcons
            name="lock"
            size={24}
            color="#626262"
            style={{ position: "absolute", left: 12, top: 12 }}
          />

          <TouchableOpacity
            onPress={() => setSecure((s) => !s)}
            style={{ position: "absolute", right: 12, top: 12 }}
            accessibilityLabel={secure ? "Show password" : "Hide password"}
          >
            <MaterialIcons
              name={secure ? "visibility-off" : "visibility"}
              size={24}
              color="#626262"
            />
          </TouchableOpacity>
        </View>
      </View>

      <TouchableOpacity
        onPress={() => {
          // TODO: navigate to Forgot Password screen
        }}
        style={{ width: 317, marginTop: 12, alignItems: "flex-end" }}
        accessibilityLabel="Forgot Password"
      >
        <Text style={{ fontSize: 12, color: "#F83758" }}>Forgot Password</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={{
          marginTop: 67,
          width: 317,
          height: 55,
          backgroundColor: "#F83758",
          borderRadius: 10,
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Text
          style={{ color: "#FFFFFF", fontSize: 20, fontWeight: "semibold" }}
        >
          Login
        </Text>
      </TouchableOpacity>

      <View
        style={{
          marginTop: 130,
          width: 317,
          height: 91,
          alignItems: "center",
        }}
      >
        <View
          style={{
            width: 194,
            alignItems: "center",
            height: 136
          }}
        >
          <Text>-OR Continue with-</Text>

          <View
            style={{
              display: "flex",
              flexDirection: "row",
              justifyContent: "space-between",
              width: 180,
              marginTop: 20,
            }}
          >
            <TouchableOpacity>
              <View
                style={{
                  width: 54,
                  height: 54,
                  borderWidth: 1,
                  alignItems: "center",
                  justifyContent: "center",
                  borderRadius: 50,
                  borderColor: "#F83758",
                }}
              >
                <Image
                  style={{ width: 24, height: 24 }}
                  source={require("../Images/Google_icon.webp")}
                />
              </View>
            </TouchableOpacity>
            <TouchableOpacity>
              <View
                style={{
                  width: 54,
                  height: 54,
                  borderWidth: 1,
                  alignItems: "center",
                  justifyContent: "center",
                  borderRadius: 50,
                  borderColor: "#F83758",
                }}
              >
                <Image
                  style={{ width: 24, height: 24 }}
                  source={require("../Images/apple-logo.webp")}
                />
              </View>
            </TouchableOpacity>
            <TouchableOpacity>
              <View
                style={{
                  width: 54,
                  height: 54,
                  borderWidth: 1,
                  alignItems: "center",
                  justifyContent: "center",
                  borderRadius: 50,
                  borderColor: "#F83758",
                }}
              >
                <Image
                  style={{ width: 24, height: 24 }}
                  source={require("../Images/facebook-icon.webp")}
                />
              </View>
            </TouchableOpacity>
          </View>

          <View style={{ marginTop: 20 }}>
                    <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          <Text style={{ fontSize: 14, color: '#666' }}>Don't have an account? </Text>
          <TouchableOpacity
            onPress={() => {
              // TODO: navigate to SignUp / Register screen
            }}
            accessibilityLabel="Sign up"
          >
            <Text style={{ fontSize: 14, color: '#F83758', fontWeight: 'semibold' }}>Sign up</Text>
          </TouchableOpacity>
        </View>
            {/* <Text>
              Create An Account </Text><Text>
                <Text style={{color: "#F83758", fontWeight: "semibold", fontSize: 14}}>Sign Up</Text>
            </Text> */}
          </View>
        </View>
      </View>
    </View>
  );
};

export default Signup;
