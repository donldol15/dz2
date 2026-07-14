import { useState } from 'react'
import './App.css'
import Greeting from './Component/Greeting'
import ShoppingList from './Component/ShoppingList';
import OrderStatus from "./Component/OrderStatus";

function App() {

  const item = ["Хлеб", "Молоко", "Яйца", "Сыр"];

   const orders = [
    { orderId: 148, status: "в пути" },
    { orderId: 452, status: "обработан" },
    { orderId: 766, status: "доставлен" }
  ];


  return (
  <div>
      <Greeting name="Neck" sname="Chack"/>
      
      <div>
        <h1>Список продуктов</h1>
        <ShoppingList item = {item} />
      </div>

<div>
      {orders.map((order) => (
        <OrderStatus
          key={order.orderId}
          orderId={order.orderId}
          status={order.status}
        />
      ))}
    </div>



  </div>

    
  )
}

export default App
