import { FontAwesome5 } from "@expo/vector-icons";
import { Text, TouchableOpacity, View } from "react-native";

const GuestPickerComponent = ({guest, setGuest}) => {
  

  const handlePlus = () => {
    if(guest < 12) setGuest(guest + 1);
  };

  const handleMinus = () => {
    if(guest > 1) setGuest(guest - 1);
  };
  return (
    <View className="flex flex-row gap-5">
      <TouchableOpacity className="flex-row items-center">
        <FontAwesome5
          onPress={handleMinus}
          name="minus"
          size={24}
          color="#f49b33"
        //   disabled={!guest}
        />
      </TouchableOpacity>
      <Text className="text-xl text-white  max-w-[30%]">{guest}</Text>
      <TouchableOpacity className="flex-row items-center">
        <FontAwesome5
          onPress={handlePlus}
          name="plus"
          size={24}
          color="#f49b33"
        //   disabled={guest==10}
        />
      </TouchableOpacity>
    </View>
  );
};

export default GuestPickerComponent;
