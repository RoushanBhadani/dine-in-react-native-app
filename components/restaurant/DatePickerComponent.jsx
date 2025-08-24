// import DateTimePicker from "@react-native-community/datetimepicker";
// import { useState } from "react";
// import { Platform, Text, TouchableOpacity, View } from "react-native";

// const DatePickerComponent = () => {
//   const [show, setShow] = useState(false);
//   const [date, setDate] = useState(new Date());
//   const handlePress = () => {
//     setShow(true);
//   };
//   return (
//     <View className="flex flex-row">
//       <TouchableOpacity onPress={handlePress}>
//         {Platform.OS === "android" && <Text>{date.toLocaleDateString()}</Text>}
//         {Platform.OS === "android" && show && (
//           <DateTimePicker
//             accentColor="#f49b33"
//             textColor="#f49b33"
//             value={date}
//             mode="date"
//             display="default"
//             minimumDate={new Date()}
//             maximumDate={new Date(new Date().setDate(new Date().getDate() + 7))}
//           />
//         )}
//         {Platform.OS === "ios" && show && (
//           <DateTimePicker
//             accentColor="#f49b33"
//             textColor="#f49b33"
//             value={date}
//             mode="date"
//             display="default"
//             minimumDate={new Date()}
//             maximumDate={new Date(new Date().setDate(new Date().getDate() + 7))}
//           />
//         )}

//       </TouchableOpacity>
//     </View>
//   );
// };

// export default DatePickerComponent;

import DateTimePicker, {
  DateTimePickerAndroid,
} from "@react-native-community/datetimepicker";

import { useState } from "react";
import { Platform, Text, TouchableOpacity, View } from "react-native";

const DatePickerComponent = ({date, setDate}) => {

  const onChange = (event, selectedDate) => {
    if (selectedDate) {
      setDate(selectedDate);
    }
  };

  const showDatePicker = () => {
    if (Platform.OS === "android") {
      DateTimePickerAndroid.open({
        value: date,
        onChange,
        mode: "date",
        display: "default",
        minimumDate: new Date(),
        maximumDate: new Date(new Date().setDate(new Date().getDate() + 7)),
      });
    }
  };
 
  return (
    <View className="flex flex-row">
      <TouchableOpacity onPress={showDatePicker} className={`${Platform.OS === "ios" ? "ml-1" : "ml-4"}`}>
        {Platform.OS === "android" && <View className="bg-[#474747] px-3 py-2 rounded-md"><Text className="text-white text-lg">{date.toLocaleDateString()}</Text></View>}
        {Platform.OS === "ios" && (
          <DateTimePicker
            value={date}
            onChange={onChange}
            mode="date"
            display="default"
            minimumDate={new Date()}
            maximumDate={new Date(new Date().setDate(new Date().getDate() + 7))}
          />
        )}
      </TouchableOpacity>
    </View>
  );
};

export default DatePickerComponent;
