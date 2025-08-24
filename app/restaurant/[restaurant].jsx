import { Ionicons } from "@expo/vector-icons";
import FontAwesome5 from "@expo/vector-icons/FontAwesome5";
import { useLocalSearchParams } from "expo-router";
import { collection, getDocs, query, where } from "firebase/firestore";
import { useEffect, useRef, useState } from "react";
import {
  Dimensions,
  FlatList,
  Image,
  Linking,
  Platform,
  ScrollView,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import DatePickerComponent from "../../components/restaurant/DatePickerComponent";
import FindSlots from "../../components/restaurant/FindSlots";
import GuestPickerComponent from "../../components/restaurant/GuestPickerComponent";
import { db } from "../../config/firebaseConfig";

const Restaurant = () => {
  const { restaurant } = useLocalSearchParams();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [restaurantData, setRestaurantData] = useState({});
  const [carouselData, setCarouselData] = useState({});
  const [slotsData, setSlotsData] = useState({});
  const flatListRef = useRef(null);
  const windowWidth = Dimensions.get("window").width;

  const [date, setDate] = useState(new Date());
  const [guest, setGuest] = useState(1);
  const [selectedSlot, setSelectedSlot] = useState(null)

  const handleNextImage = () => {
    const carouselLength = carouselData[0]?.images.length;
    if (currentIndex < carouselLength - 1) {
      const nextIndex = currentIndex + 1;
      setCurrentIndex(nextIndex);
      flatListRef.current.scrollToIndex({ index: nextIndex, animated: true });
    }

    if (currentIndex == carouselLength - 1) {
      const nextIndex = 0;
      setCurrentIndex(nextIndex);
      flatListRef.current.scrollToIndex({ index: nextIndex, animated: true });
    }
  };

  const handlePrevImage = () => {
    const carouselLength = carouselData[0]?.images.length;
    if (currentIndex > 0) {
      const prevIndex = currentIndex - 1;
      setCurrentIndex(prevIndex);
      flatListRef.current.scrollToIndex({ index: prevIndex, animated: true });
    }

    if (currentIndex == 0) {
      const prevIndex = carouselLength - 1;
      setCurrentIndex(prevIndex);
      flatListRef.current.scrollToIndex({ index: prevIndex, animated: true });
    }
  };

  const carouselItem = ({ item }) => {
    return (
      <View
        style={{ width: windowWidth - 2 }}
        className="h-64 relative rounded-[25px]"
      >
        <View
          style={{
            position: "absolute",
            top: "50%",
            backgroundColor: "rgba(0,0,0,0.6)",
            borderRadius: 50,
            padding: 5,
            zIndex: 10,
            right: "6%",
          }}
        >
          <FontAwesome5
            onPress={handleNextImage}
            name="arrow-right"
            size={24}
            color="white"
          />
        </View>
        <View>
          <Image
            source={{ uri: item }}
            style={{
              opacity: 0.5,
              backgroundColor: "black",
              marginRight: 20,
              marginLeft: 5,
              borderRadius: 25,
            }}
            className="h-64"
          />
        </View>
        <View
          style={{
            position: "absolute",
            top: "50%",
            backgroundColor: "rgba(0,0,0,0.6)",
            borderRadius: 50,
            padding: 5,
            zIndex: 10,
            left: "2%",
          }}
        >
          <FontAwesome5
            onPress={handlePrevImage}
            name="arrow-left"
            size={24}
            color="white"
          />
        </View>
        <View
          style={{
            position: "absolute",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            flexDirection: "row",
            left: "50%",
            transform: [{ translateX: -50 }],
            zIndex: 10,
            bottom: 15,
          }}
        >
          {carouselData[0].images?.map((_, i) => (
            <View
              key={i}
              className={`bg-white h-2 w-2 ${i === currentIndex && "h-3 w-3"} p-1 mx-1 rounded-full`}
            />
          ))}
        </View>
      </View>
    );
  };
  const getRestaurantData = async () => {
    try {
      const restaurantQuery = query(
        collection(db, "resturants"),
        where("name", "==", restaurant)
      );
      const restaurantSnapshot = await getDocs(restaurantQuery);
      if (restaurantSnapshot.empty) {
        console.log("No matching restaurants found");
        return;
      }

      for (const doc of restaurantSnapshot.docs) {
        const restaurantData = doc.data();
        setRestaurantData(restaurantData);

        const carouselQuery = query(
          collection(db, "carousel"),
          where("res_id", "==", doc.ref)
        );

        const carouselSnapshot = await getDocs(carouselQuery);
        const carouselImages = [];

        if (carouselSnapshot.empty) {
          console.log("No carousel data found");
          return;
        }

        carouselSnapshot.forEach((carouselDoc) => {
          carouselImages.push(carouselDoc.data());
        });
        setCarouselData(carouselImages);

        const slotQuery = query(
          collection(db, "slots"),
          where("ref_id", "==", doc.ref)
        );

        const slotSnapshot = await getDocs(slotQuery);
        const slots = [];

        if (slotSnapshot.empty) {
          console.log("No slot data found");
          return;
        }

        slotSnapshot.forEach((slotDoc) => {
          slots.push(slotDoc.data());
        });
        setSlotsData(slots[0]?.slot);
      }
    } catch (error) {
      console.log("Error Fetching Data: ", error.message);
    }
  };

  useEffect(() => {
    getRestaurantData();
  }, []);

  const handleLocation = async (url) => {
    const supported = await Linking.canOpenURL(url);

    if (supported) {
      await Linking.openURL(url);
    } else {
      console.log("Don't know the location", url);
    }
  };

  return (
    <SafeAreaView
      style={[
        { backgroundColor: "#2b2b2b" },
        Platform.OS === "android" && { paddingBottom: 40 },
        Platform.OS === "ios" && { paddingBottom: 20 },
      ]}
    >
      <ScrollView className="h-full">
        <View className="flex-1 my-2 p-2">
          <Text className="text-xl text-PRIMARY mr-2 font-semibold">
            {restaurant}
          </Text>
          <View className="border-b border-PRIMARY" />
        </View>
        <View className="h-26 max-w-[98%] mx-2 rounded-[25px]">
          <FlatList
            ref={flatListRef}
            data={carouselData[0]?.images}
            renderItem={carouselItem}
            horizontal
            scrollEnabled={false}
            style={{ borderRadius: 25 }}
            showsHorizontalScrollIndicator={false}
          />
        </View>
        <View className="flex-1 flex-row mt-2 p-2">
          <Ionicons name="location-sharp" size={24} color="#f49b33" />
          <Text className="max-w-[75%] text-white mx-1">
            {restaurantData?.address} |{" "}
            <Text
              onPress={()=>{handleLocation(restaurantData?.direction)}}
              className="underline flex items-center ml-2 mt-1 text-[#f49b33] italic font-semibold"
            >
              Get Direction
            </Text>
          </Text>
        </View>
        <View className="flex-1 flex-row ml-3 pb-5">
          <Ionicons name="time" size={18} color="#f49b33" />
          <Text className="max-w-[75%] mx-2 font-semibold text-white">
            {restaurantData?.opening} - {restaurantData?.closing}
          </Text>
        </View>
        <View className="gap-5 border mx-4 px-3 py-5 rounded border-PRIMARY">
          <View className="flex-1 flex-row justify-between items-center mx-3">
            <View className="flex-row">
              <Ionicons name="calendar" size={18} color="#f49b33" />
              <Text className="mx-2 text-PRIMARY">Select booking date</Text>
            </View>
            <DatePickerComponent date={date} setDate={setDate} />
          </View>
          <View className="flex-1 flex-row justify-between items-center mx-3">
            <View className="flex-row">
              <Ionicons name="people" size={18} color="#f49b33" />
              <Text className="mx-2 text-PRIMARY">Select number of guests</Text>
            </View>
            <GuestPickerComponent guest={guest} setGuest={setGuest}/>
          </View>
        </View>
        <View className="flex-1">
          <FindSlots restaurant={restaurant} date={date} guest={guest} slots={slotsData} selectedSlot={selectedSlot} setSelectedSlot={setSelectedSlot}/>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default Restaurant;
