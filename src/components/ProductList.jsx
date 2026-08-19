import React from 'react';
import ProductCard from './ProductCard';
const ProductList=({products,removeProduct})=>
{
  return(
    <div>
      {products.map((product)=>
       (
         <ProductCard key={product.id}product={product}removeProduct={removeProduct}/>
       ))}
    </div>
  );
 };
export default ProductList;