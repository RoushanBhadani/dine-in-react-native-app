import AsyncStorage from "@react-native-async-storage/async-storage";
import { router, useRouter } from "expo-router";
import { useEffect } from "react";
import { Image, ScrollView, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import logo from "../assets/images/dinetimelogo.png";
import footerImg from "../assets/images/Frame.png";
import { requestPermission } from "../config/requestPermission";



export default function Index() {
  const route = useRouter();

  useEffect(()=>{
    requestPermission()
  },[])

  const handleGuest = async () => {
    await AsyncStorage.setItem("isGuest", "true");
    router.push("/home");
  };
  return (
    <SafeAreaView className={`bg-SECONDARY`}>
      {/* <StatusBar barStyle={"light-content"} backgroundColor={"black"}/> if status bar color not inherit the backgroundColor */}
      <ScrollView contentContainerStyle={{ height: "100%" }}>
        <View className="m-2 justify-center items-center">
          <Image source={logo} style={{ width: 300, height: 300 }} />
          <View className="w-3/4">
            <TouchableOpacity
              onPress={() => {
                route.push("/signup");
              }}
              className="p-2 my-2 bg-PRIMARY text-black rounded-lg"
            >
              <Text className="text-lg font-medium text-center">Sign Up</Text>
            </TouchableOpacity>
          </View>
          <View className="w-3/4">
            <TouchableOpacity
              onPress={handleGuest}
              className="p-2 my-2 bg-SECONDARY border border-PRIMARY rounded-lg"
            >
              <Text className="text-lg font-medium text-center text-PRIMARY">
                Guest User
              </Text>
            </TouchableOpacity>
          </View>
          <View>
            <Text className="text-center text-base font-medium my-4 text-white">
              <View className="border-b-2 border-PRIMARY  mb-1 w-24" />{"    "}or{" "}
              <View className="border-b-2 border-PRIMARY mb-1 w-24" />
            </Text>

            <TouchableOpacity onPress={()=>{route.push("/signin")}} className="flex flex-row justify-center items-center gap-2">
              <Text className="text-white font-semibold">Already a User?</Text>
              <Text className="text-base font-semibold underline text-PRIMARY">SignIn</Text>
            </TouchableOpacity>
          </View>
        </View>
        <View className="flex-1">
          <Image source={footerImg} className="w-full h-full" resizeMode="contain"/>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
