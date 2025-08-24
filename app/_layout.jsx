import AsyncStorage from "@react-native-async-storage/async-storage";
import { Stack, useRouter } from "expo-router";
import { useEffect } from "react";

import "../global.css";



export default function RootLayout() {
  const router = useRouter()

  

  useEffect(() => {
    const verify = async () => {
      const email = await AsyncStorage.getItem("userEmail");

      if(email){
        router.push("/home")
      }else{
        router.push("/")
      }
    };
    verify()
  }, []);
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index" />
      <Stack.Screen name="(tabs)" />
    </Stack>
  );
}
