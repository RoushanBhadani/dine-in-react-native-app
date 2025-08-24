// import AsyncStorage from "@react-native-async-storage/async-storage";
// import * as Device from "expo-device";
// import * as Notifications from "expo-notifications";
// import { useRouter } from "expo-router";
// import {
//   collection,
//   getDocs,
//   getFirestore,
//   query,
//   where,
// } from "firebase/firestore";
// import { useEffect, useState } from "react";
// import { ActivityIndicator, Alert, FlatList, Text, TouchableOpacity, View } from "react-native";

// import { SafeAreaView } from "react-native-safe-area-context";

// Notifications.setNotificationHandler({
//   handleNotification: async () => ({
//     shouldShowAlert: true,
//     shouldPlaySound: true,
//     shouldSetBadge: false,
//     shouldShowBanner: true,
//     shouldShowList: true,
//   }),
// });

// const History = () => {
//   const [userEmail, setUserEmail] = useState(null);
//   const [booking, setBooking] = useState(null);
//   const [loading, setLoading] = useState(null);
//   const [permissionGranted, setPermissionsGranted] = useState(false);

//   const router = useRouter();
//   const db = getFirestore();

//   useEffect(() => {
//     const fetchEmail = async () => {
//       const email = await AsyncStorage.getItem("userEmail");
//       setUserEmail(email);
//     };

//     fetchEmail();
//   }, []);

//   useEffect(() => {
//     const requestPermission = async () => {
//       if (Device.isDevice) {
//         const { status: existingStatus } = await Notifications.getPermissionsAsync();
//         let finalStatus = existingStatus;
//         if (existingStatus !== "granted") {
//           const { status } = await Notifications.requestPermissionsAsync();
//           finalStatus = status;
//         }
//         setPermissionsGranted(finalStatus === "granted");
//       } else {
//         console.log("Must use a physical device for push notifications");
//       }
//     };
//     requestPermission();
//   }, []);

//   const fetchBooking = async () => {
//       if (userEmail) {
//         try {
//           const bookingCollection = collection(db, "bookings");
//           const bookingQuery = query(
//             bookingCollection,
//             where("email", "==", userEmail)
//           );
//           const bookingSnapshot = await getDocs(bookingQuery);
//           const bookingList = bookingSnapshot.docs.map((doc) => ({
//             id: doc.id,
//             ...doc.data(),
//           }));
//           setBooking(bookingList);

//           await Notifications.scheduleNotificationAsync({
//       content: {
//         title: "Your Booking",
//         body: `item(s) have been in your cart. Please proceed to checkout`,
//         sound: "default",
//       },
//       trigger: new Date(Date.now() + 10 * 1000),
//     });
//         } catch (error) {
//           Alert.alert("Error", "Could not fetch booking");
//         }
//       }
//       setLoading(false);
//     };

//   useEffect(() => {
//     fetchBooking();

//   }, [userEmail]);

//   if (loading) {
//     return <ActivityIndicator color="white" />;
//   }

//   return (
//     <SafeAreaView className="flex-1 bg-SECONDARY">
//       {userEmail ? (
//         <FlatList
//           data={booking}
//           onRefresh={fetchBooking}
//           refreshing={loading}
//           keyExtractor={(item) => item.id}
//           renderItem={({ item }) => (
//             <View className="p-4 border-b border-[#fb9b33]">
//               <Text className="text-white">Date: {item.date}</Text>
//               <Text className="text-white">Slot: {item.slot}</Text>
//               <Text className="text-white">Guest: {item.guests}</Text>
//               <Text className="text-white">Restaurant: {item.restaurant}</Text>
//             </View>
//           )}
//         />
//       ) : (
//         <View className="flex-1 justify-center items-center">
//           <Text className="text-white mb-4 text-lg">Please signin</Text>
//           <TouchableOpacity onPress={()=>{router.push("/signup")}} className="p-2 my-2 bg-PRIMARY text-black rounded-lg mt-10">
//             <Text className="text-lg font-semibold text-center">Sign up</Text>
//           </TouchableOpacity>
//         </View>
//       )}
//     </SafeAreaView>
//   );
// };

// export default History;

import AsyncStorage from "@react-native-async-storage/async-storage";
import * as Notifications from "expo-notifications";
import { useRouter } from "expo-router";
import {
  collection,
  deleteDoc,
  doc,
  getDocs,
  getFirestore,
  query,
  where,
} from "firebase/firestore";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  FlatList,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { requestPermission } from "../../config/requestPermission";

const History = () => {
  const [userEmail, setUserEmail] = useState(null);
  const [booking, setBooking] = useState([]);
  const [loading, setLoading] = useState(true);
  const [permissionGranted, setPermissionsGranted] = useState(false);

  const router = useRouter();
  const db = getFirestore();

  useEffect(() => {
    const fetchEmail = async () => {
      const email = await AsyncStorage.getItem("userEmail");
      setUserEmail(email);
    };
    fetchEmail();
  }, []);

  const verifyPermission = async () => {
    const permission = await AsyncStorage.getItem("permission");
    setPermissionsGranted(permission);
  };

  useEffect(() => {
    requestPermission();
    verifyPermission();
  }, []);

  const fetchBooking = async () => {
    if (!userEmail) return;

    try {
      setLoading(true);
      const bookingCollection = collection(db, "bookings");
      const bookingQuery = query(
        bookingCollection,
        where("email", "==", userEmail)
      );
      const bookingSnapshot = await getDocs(bookingQuery);
      const bookingList = bookingSnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      // console.log(bookingList[0].date)
      setBooking(bookingList);

      if (bookingList.length > 0 && permissionGranted) {
        await Notifications.scheduleNotificationAsync({
          content: {
            title: "Booking Reminder",
            body: "You have bookings. Don't forget to check them out!",
            sound: "default",
          },
          trigger: { seconds: 10 },
        });
      }
    } catch (error) {
      Alert.alert("Error", "Could not fetch booking");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (userEmail) fetchBooking();
  }, [userEmail]);

  const deleteBooking = async (id) => {
    try {
      await deleteDoc(doc(db, "bookings", id));
      Alert.alert("Success", "Booking cancelled successfully");
      fetchBooking();
    } catch (error) {
      Alert.alert("Error", "Could not cancel booking");
    }
  };

  const handleCancelBooking = (id) => {
    Alert.alert(
      "Cancel Booking",
      "Are you sure you want to cancel this booking?",
      [
        { text: "No", style: "cancel" },
        { text: "Yes", onPress: () => deleteBooking(id) },
      ],
      { cancelable: true }
    );
  };

  if (loading) {
    return <ActivityIndicator color="white" />;
  }

  return (
    <SafeAreaView className="flex-1 bg-SECONDARY">
      {userEmail ? (
        <FlatList
          data={booking}
          onRefresh={fetchBooking}
          refreshing={loading}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View className="p-4 border-b border-[#fb9b33]">
              <View>
                <Text className="text-white">Date: {item.date}</Text>
                <Text className="text-white">Slot: {item.slot}</Text>
                <Text className="text-white">Guest: {item.guests}</Text>
                <Text className="text-white">
                  Restaurant: {item.restaurant}
                </Text>
              </View>
              <TouchableOpacity
                className="bg-red-500 p-2 mt-2 rounded-md"
                onPress={() => handleCancelBooking(item.id)}
              >
                <Text className="text-white text-center">Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity
                className="bg-PRIMARY p-2 mt-2 rounded-md"
                onPress={()=>{router.push(`/restaurant/${item.restaurant}`)}}
              >
                <Text className="text-white text-center">Go to restaurant</Text>
              </TouchableOpacity>
            </View>
          )}
        />
      ) : (
        <View className="flex-1 justify-center items-center">
          <Text className="text-white mb-4 text-lg">Please signin</Text>
          <TouchableOpacity
            onPress={() => {
              router.push("/signup");
            }}
            className="p-2 my-2 bg-PRIMARY text-black rounded-lg mt-10"
          >
            <Text className="text-lg font-semibold text-center">Sign up</Text>
          </TouchableOpacity>
        </View>
      )}
    </SafeAreaView>
  );
};

export default History;
