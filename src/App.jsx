import React, { useState } from 'react';
import ProductList from './components/ProductList';

const App=()=> 
  {
    const[myProducts,setMyProducts]=useState(
     [
        {id:1,name:"Laptop",price:"$999",inStock:true},
       {id:2,name:"Phone",price:"$699",inStock:false},
       {id:3,name:"Tablet",price:"$499",inStock:true}
   ]
  );

  const [filter,setFilter]=useState("all");
  function removeProduct(id)
   {
     setMyProducts(myProducts.filter(product=>product.id !==id));
   }
  const filteredProducts=myProducts.filter((product)=> 
    {
    if(filter==="available") 
      {
        return product.inStock===true;
      }
    if(filter==="unavailable") 
      {
        return product.inStock===false;
      }
    return true;
  });
  return (
    <div>
      <h1>Product Dashboard</h1>
        <button onClick={()=>setFilter("all")}>All</button>
       <button onClick={()=>setFilter("available")}>Available</button>
       <button onClick={()=>setFilter("unavailable")}>Unavailable</button>
       <ProductList products={filteredProducts}removeProduct={removeProduct}/>
    </div>
  );
};
export default App;