"use client";
import Header from "@/app/utilities/header";
import ItemList from "./item-list"
import NewItem from "./new-item";
import MealIdeas from "./meal-ideas";
import { useState, useEffect } from "react";
import { useUserAuth } from "../_utils/auth-context";
import { getItems } from "../_services/shopping-list-service";
import { addItem } from "../_services/shopping-list-service";

export default function Page() {
  const { user } = useUserAuth();
  const [ items, setItems ] = useState([]);
  const [ addedItems, setAddedItems ] = useState(0);
  const [ selectedIngredient, setSelectedIngredient ] = useState("");
  useEffect(()=>{
    loadItems()
  }, [ user, addedItems ]);

  function handleAddItem(item){
    console.log(`adding new item to array: ${item.name}`);
    addItem(user.uid, item)
    setAddedItems(addedItems + 1);
  }

  function handleChangeSelectedIngredient(ingredient){
    setSelectedIngredient(ingredient.replace(/([\u2700-\u27BF]|[\uE000-\uF8FF]|\uD83C[\uDC00-\uDFFF]|\uD83D[\uDC00-\uDFFF]|[\u2011-\u26FF]|\uD83E[\uDD10-\uDDFF])/g, '').trim().split(",")[0]);
    return selectedIngredient;
  }

  function LoadMealIdeas(){
    if(selectedIngredient != null && selectedIngredient != undefined && selectedIngredient != ""){
      return(
        <MealIdeas ingredient={selectedIngredient}/>
      )
    }
  }

  async function loadItems() {
    try {
      await user;
      getItems(user.uid).then(items => {
        console.log("Loading Items from user: "+ user.uid + "", [...items]);
        setItems([...items])
      })
    } catch(error) {
      console.log(error);
    }
  }

  if(user == null){
    return(
      <main>
        <Header/>
        <section>
          <div className="flex justify-center items-center m-30">
              <p className="text-6xl text-red-400">This page can only be accessed if you are signed in!</p>
          </div>
        </section>
      </main>
    )
  }else{
    return (
      <main>
        <Header/>
        <div className="h-full flex justify-center items-center">
          <div className="max-w-xl justify-self-end">
            <h1 className="text-4xl p-5 font-bold">Shopping List</h1>
            <NewItem onAddItem={handleAddItem} />
            <ItemList items={items} onItemSelect={handleChangeSelectedIngredient}/>
          </div>
          
          <div className="max-w-xl justify-self-start self-start">
            <LoadMealIdeas ingredient={selectedIngredient}/>
          </div>
        </div>
      </main>
    );
  }
}