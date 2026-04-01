import { Image } from "expo-image";
import React from "react";
import { Text, View, ScrollView } from "react-native";
import CustomTouchableOpacity from "./ui/CustomTouchableOpacity";
import { router } from "expo-router";

export default function WelcomBack() {
  return (
    <View style={{ height: 400 }}>
      <Image
        source={require("@/assets/images-2/welcome.jpg")}
        style={{ width: "100%", height: 200, objectFit: "cover" }}
      />

      <ScrollView style={{ padding: 16 }}>
        <Text style={{ fontSize: 24, fontWeight: 700 }}>Welcome Back</Text>
        <View
          style={{
            flexDirection: "row",
            justifyContent: "center",
            marginTop: 40,
            gap: 16,
          }}
        >
          <CustomTouchableOpacity onPress={()=>router.push('/login')}>
            <Text>Login</Text>
          </CustomTouchableOpacity>
          <CustomTouchableOpacity onPress={()=>router.push('/register')}>
            <Text>Register</Text>
          </CustomTouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
}
