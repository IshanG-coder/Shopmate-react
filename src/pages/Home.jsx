import {ProductCard} from "../components";
import product1 from "../assets/images/product1.jpg";
import product2 from "../assets/images/product2.jpg";
import product3 from "../assets/images/product3.jpg";

import { useTitle } from "../hooks/useTitle";

export const Home = () => {
  useTitle("Home");

    const products=[
    {"id":1,"name":"Sony LH-002","price":1009,"image":product1},
    {"id":2,"name":"Samsung HH-002","price":809,"image":product2},
    {"id":3,"name":"LG EE-002","price":1889,"image":product3},
    {"id":4,"name":"Boat BBG-002","price":2922,"image":product1},
    {"id":5,"name":"IG II2-002","price":999,"image":product2},
    {"id":6,"name":"Apple AA-CD22","price":8669,"image":product3}
   ]

  return (
    <div>
      <section className="products">
        {products.map((product)=>(
           <ProductCard key={product.id} product={product} />
        ))}
       
      </section>
      
    </div>
  )
}

