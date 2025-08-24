// import { collection, doc, setDoc } from "firebase/firestore";
// import { restaurants } from "../store/restaurants";
// import { db } from "./firebaseConfig";

// const restaurantData = restaurants

// const uploadData = async () => {
//     try{
//         for(let i=0;i<restaurantData.length;i++){
//             const restaurant = restaurantData[i]
//             const docRef = doc(collection(db, "resturants"), `resturants_${i+1}`);
//             await setDoc(docRef, restaurant)
//         }
//         console.log("Data uploaded")
//     }catch(error){
//         console.log(error.message)
//     }
// }

// export default uploadData


// import { collection, doc, setDoc } from "firebase/firestore";
// import { carouselImages } from "../store/restaurants";
// import { db } from "./firebaseConfig";

// const restaurantData = carouselImages

// const uploadData = async () => {
//     try{
//         for(let i=0;i<restaurantData.length;i++){
//             const restaurant = restaurantData[i]
//             const docRef = doc(collection(db, "carousel"), `carousel_${i+1}`);
//             await setDoc(docRef, restaurant)
//         }
//         console.log("Data uploaded")
//     }catch(error){
//         console.log(error.message)
//     }
// }

// export default uploadData


import { collection, doc, setDoc } from "firebase/firestore";
import { slots } from "../store/restaurants";
import { db } from "./firebaseConfig";

const restaurantData = slots

const uploadData = async () => {
    try{
        for(let i=0;i<restaurantData.length;i++){
            const restaurant = restaurantData[i]
            const docRef = doc(collection(db, "slots"), `slot_${i+1}`);
            await setDoc(docRef, restaurant)
        }
        console.log("Data uploaded")
    }catch(error){
        console.log(error.message)
    }
}

export default uploadData