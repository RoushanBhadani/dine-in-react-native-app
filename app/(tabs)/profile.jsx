import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";
import { getAuth, signOut } from "firebase/auth";
import { useEffect, useState } from "react";
import { Alert, Text, TouchableOpacity, View } from "react-native";

const Profile = () => {
  const [userEmail, setUserEmail] = useState("");
  const router = useRouter()
  const auth = getAuth()
  useEffect(() => {
    const fetchUserEmail = async () => {
      const email = await AsyncStorage.getItem("userEmail");
      setUserEmail(email);
    };

    fetchUserEmail();
  }, []);

  const handleLogout = async () => {
    try {
      await signOut(auth)
      await AsyncStorage.removeItem("userEmail")
      Alert.alert("Logged Out", "You have been logged out successfully")
      router.push("/")
    } catch (error) {
      Alert.alert("Logged Error: Error While Logging out")
    }
  }

  const handleSignup = () => {
    router.push("/signup")
  }
  return (
    <View className="flex-1 justify-center items-center bg-SECONDARY">
      <Text>User Profile</Text>
      {userEmail ? (
        <>
          <Text className="text-white text-lg mb-6">Email: {userEmail}</Text>
          <TouchableOpacity
            onPress={handleLogout}
            className="p-2.5 my-2 bg-[#f49b33]  text-black rounded-lg mt-10"
          >
            <Text className="text-lg font-semibold text-center">Log out</Text>
          </TouchableOpacity>
        </>
      ) : (
        <>
        <TouchableOpacity
            onPress={handleSignup}
            className="p-2.5 my-2 bg-[#f49b33]  text-black rounded-lg mt-10"
          >
            <Text className="text-lg font-semibold text-center">Sign up</Text>
          </TouchableOpacity>
        </>
      )}
    </View>
  );
};

export default Profile;
