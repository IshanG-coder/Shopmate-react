import { CartCard } from "../components/CartCard";
import product2 from "../assets/images/product2.jpg";
import product3 from "../assets/images/product3.jpg";
import {useTitle} from "../hooks/useTitle";

export const Cart = () => {
  useTitle("Cart");
   const products=[
    {id:1,"name":"boat","price":2000,"image":product2},
    {id:2,"name":"Prime","price":3444,"image":product3}
  ]

  return (
    <main>
      <section className="cart">
        <h2>Cart Items : {products.length}</h2>
        {products.map((data)=>(
          <CartCard key={data.id} product={data} />
        ))}
      </section>
      </main>
  )
}
