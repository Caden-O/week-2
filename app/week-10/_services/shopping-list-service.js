import { db } from "../_utils/firebase";
import { collection, getDocs, addDoc, query } from "firebase/firestore";

export const getItems = async (userId) => {
  const items = []
  const q = query(
  collection(db, "users", userId, "items")
  );
  const querySnapshot = await getDocs(q);
    querySnapshot.forEach((doc) => {
    const item = doc.data()
    item.id = doc.id;
    items.push(item);
  });
  return [...items];
}

export const addItem = async (userId, item) => {  
  const docRef = await addDoc(collection(db, "users", userId, "items"), {
    name: item.name,
    quantity: item.quantity,
    category: item.category,
  });
  console.log("created: ",docRef);
}