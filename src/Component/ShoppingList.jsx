function ShoppingList ({item}) {
  
    return (
      <ul>
         {item.map((item, index) => (
            <li key={index}>{item}</li>
        ))}
    </ul>
    )
}

export default ShoppingList;