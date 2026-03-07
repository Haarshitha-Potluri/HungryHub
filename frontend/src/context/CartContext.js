import React, { createContext, useState } from "react";

export const CartContext = createContext();

export function CartProvider({ children }) {

const [cart,setCart] = useState([]);

const addToCart = (item) => {

setCart((prev)=>{

const existing = prev.find(i => i.id === item.id);

if(existing){
return prev.map(i =>
i.id === item.id ? {...i, quantity: i.quantity + 1} : i
);
}

return [...prev,{...item,quantity:1}];

});

};

const increaseQty = (id)=>{
setCart(cart.map(item =>
item.id === id ? {...item,quantity:item.quantity+1} : item
));
};

const decreaseQty = (id)=>{
setCart(cart.map(item =>
item.id === id ? {...item,quantity:item.quantity-1} : item
).filter(item=>item.quantity>0));
};

const clearCart = ()=>setCart([]);

return(
<CartContext.Provider value={{cart,addToCart,increaseQty,decreaseQty,clearCart}}>
{children}
</CartContext.Provider>
);

}