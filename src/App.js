import React, { useState } from 'react';
import { CartProvider } from './marketplace';
import Marketplace from './marketplace';

export default function App() {
  const [openCart, setOpenCart] = useState(false);

  return (
    <CartProvider>
      <Marketplace openCart={openCart} setOpenCart={setOpenCart} />
    </CartProvider>
  );
}