import { BlurView } from "expo-blur";
import { useRouter } from "expo-router";
import { collection, getDocs, query } from "firebase/firestore";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  Image,
  ImageBackground,
  Platform,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import logo from "../../assets/images/dinetimelogo.png";
import banner from "../../assets/images/homeBanner.png";
import { db } from "../../config/firebaseConfig";

const Home = () => {
  const router = useRouter()
  const[restaurants, setRestaurants] = useState([])

  const getRestaurants = async () => {
    const q = query(collection(db,"resturants"))
    const res = await getDocs(q)

    res.forEach((item)=>{
      setRestaurants((prev)=>[...prev,item.data()])
    })
  }

  useEffect(() => {
    getRestaurants()
  }, [])
  
  const renderItem = ({ item }) => (
    <TouchableOpacity className="bg-[#5f5f5f] max-h-64 max-w-xs flex justify-center rounded-lg p-4 mx-4 shadow-md" onPress={()=>router.push(`/restaurant/${item.name}`)}>
      <Image
        resizeMode="cover"
        source={{ uri: item.image }}
        className="h-28 mb-1 mt-2 rounded-lg"
      />
      <Text className="text-white text-lg font-bold mb-2">{item.name}</Text>
      <Text className="text-white text-xs mb-2">{item.address}</Text>
      <Text className="text-white text-xs mb-2">Open: {item.opening} - Close: {item.closing}</Text>
    </TouchableOpacity>
  );
  return (
    <SafeAreaView style={[{ backgroundColor: "#2b2b2b" }, Platform.OS==="android" &&{paddingBottom:40}, Platform.OS==="ios" && {paddingBottom:20}]}>
      <View className="flex items-center mt-2">
        <View className="dark-shade-100 w-11/12 rounded-lg shadow-lg justify-between items-center flex flex-row p-2">
          <View className="flex flex-row items-center">
            <Text
              className={`text-base h-10 text-white mr-2`}
              style={{
                paddingTop: Platform.OS === "ios" ? 8 : 6,
                marginLeft: 10,
              }}
            >
              Welcome to
            </Text>
            <Image source={logo} resizeMode="contain" className="w-20 h-20" />
          </View>
        </View>
      </View>
      <ScrollView stickyHeaderIndices={[0]}>
        <ImageBackground
          resizeMode="cover"
          className=" w-full h-52 items-center justify-center bg-SECONDARY"
          source={banner}
        >
          <BlurView
            intensity={Platform.OS === "android" ? 100 : 50}
            tint="dark"
            className="w-full p-4 "
          >
            <Text className="text-center text-3xl font-bold text-white">
              Dine with your loved ones
            </Text>
          </BlurView>
        </ImageBackground>
        <View className="p-4 bg-SECONDARY flex-row items-center">
          <Text className="text-white text-3xl font-semibold mr-2">
            Special Discount
          </Text>
        </View>
        {restaurants.length > 0 ? (
          <FlatList
            data={restaurants}
            renderItem={renderItem}
            horizontal
            contentContainerStyle={{ padding: 16 }}
            showsHorizontalScrollIndicator={false}
            scrollEnabled={true}
          />
        ) : (
          <ActivityIndicator animating color={"#f49b33"} />
        )}

        <View className="p-4 bg-SECONDARY flex-row items-center">
          <Text className="text-PRIMARY text-3xl font-semibold mr-2">
            Our Resturants
          </Text>
        </View>
        {restaurants.length > 0 ? (
          <FlatList
            data={restaurants}
            renderItem={renderItem}
            horizontal
            contentContainerStyle={{ padding: 16 }}
            showsHorizontalScrollIndicator={false}
            scrollEnabled={true}
          />
        ) : (
          <ActivityIndicator animating color={"#f49b33"} />
        )}
        
      </ScrollView>
    </SafeAreaView>
  );
};

export default Home;
