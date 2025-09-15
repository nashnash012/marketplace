import React, { createContext, useContext, useState } from 'react';
import {
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Badge,
  Drawer,
  Box,
  Grid,
  Card,
  CardContent,
  CardActions,
  CardMedia,
  Button,
  List,
  ListItem,
  ListItemText,
  Divider,
} from '@mui/material';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import DeleteIcon from '@mui/icons-material/Delete';

// simple product dataset
const PRODUCTS = [
  { id: 'p1', name: 'RTX 5090', price: 889.456, image: 'https://cdn.mos.cms.futurecdn.net/hAcZNwUpeQQAsWfS7LZ4DC.jpg' },
  { id: 'p2', name: 'AMD RYZEN 9 3D', price: 545.129, image: 'https://www.amd.com/content/dam/amd/en/images/products/processors/ryzen/3021650-ryzen-9-9900x3d-product.jpg' },
  { id: 'p3', name: 'ASrock X870E Taichi', price: 121.866, image: 'https://bermorzone.com.ph/wp-content/uploads/2024/09/ASrock-X870E-Taichi-btz-ph-13.webp' },
  { id: 'p4', name: 'FURY BEAST DDR4', price: 435.323, image: 'https://cdn.wccftech.com/wp-content/uploads/2022/05/Kingston-FURY-Beast-DDR4-RGB-stylized-images_etail-main-HEADER-beast-ddr4-rgb_2048x960_20_06_2021-17_01.jpg' },
  { id: 'p5', name: 'AIO LIQUID COOLER', price: 23.129, image: 'https://ecommerce.datablitz.com.ph/cdn/shop/files/1_b51efdba-61ce-4e4c-b089-7ffd24716a9b.jpg?v=1709552973' },
];

// ---------------- CART CONTEXT ----------------
const CartContext = createContext();
export function useCart() { return useContext(CartContext); }

export function CartProvider({ children }) {
  const [cart, setCart] = useState([]); // {productId, product, qty}

  const addToCart = (product) => {
    setCart(prev => {
      const existing = prev.find(item => item.productId === product.id);
      if (existing) {
        return prev.map(item =>
          item.productId === product.id
            ? { ...item, qty: item.qty + 1 }
            : item
        );
      } else {
        return [...prev, { productId: product.id, product, qty: 1 }];
      }
    });
  };

  const removeFromCart = (productId) => {
    setCart(prev => prev.filter(item => item.productId !== productId));
  };

  const totalCount = cart.reduce((s, it) => s + it.qty, 0);

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, totalCount }}>
      {children}
    </CartContext.Provider>
  );
}

// ---------------- PRODUCT CARD ----------------
function ProductCard({ product }) {
  const { addToCart } = useCart();
  return (
    <Card>
      <CardMedia component="img" height="140" image={product.image} alt={product.name} />
      <CardContent>
        <Typography variant="subtitle1">{product.name}</Typography>
        <Typography variant="body2" color="text.secondary">
          ${product.price.toFixed(2)}
        </Typography>
      </CardContent>
      <CardActions>
        <Button size="small" variant="contained" onClick={() => addToCart(product)}>
          Add to Cart
        </Button>
      </CardActions>
    </Card>
  );
}

// ---------------- CART DRAWER ----------------
function CartDrawer({ open, onClose }) {
  const { cart, removeFromCart } = useCart();
  const total = cart.reduce((s, it) => s + it.qty * it.product.price, 0);

  return (
    <Drawer anchor="right" open={open} onClose={onClose}>
      <Box sx={{ width: 360, p: 2 }}>
        <Typography variant="h6">Cart</Typography>
        <List>
          {cart.length === 0 && (
            <Typography variant="body2" color="text.secondary">
              Cart is empty
            </Typography>
          )}
          {cart.map(item => (
            <React.Fragment key={item.productId}>
              <ListItem
                secondaryAction={
                  <IconButton edge="end" onClick={() => removeFromCart(item.productId)} aria-label="remove">
                    <DeleteIcon />
                  </IconButton>
                }
              >
                <ListItemText
                  primary={`${item.product.name} x ${item.qty}`}
                  secondary={`$${(item.product.price * item.qty).toFixed(2)}`}
                />
              </ListItem>
              <Divider />
            </React.Fragment>
          ))}
        </List>

        <Box sx={{ mt: 2 }}>
          <Typography variant="subtitle1">Total: ${total.toFixed(2)}</Typography>
        </Box>
      </Box>
    </Drawer>
  );
}

// ---------------- MAIN MARKETPLACE UI ----------------
export default function Marketplace({ openCart, setOpenCart }) {
  const { totalCount } = useCart();

  return (
    <Box>
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6" sx={{ flexGrow: 1 }}>NASH Marketplace</Typography>
          <IconButton color="inherit" onClick={() => setOpenCart(true)} aria-label="cart">
            <Badge badgeContent={totalCount} color="error">
              <ShoppingCartIcon />
            </Badge>
          </IconButton>
        </Toolbar>
      </AppBar>

      <Box sx={{ p: 3 }}>
        <Grid container spacing={2}>
          {PRODUCTS.map(p => (
            <Grid item xs={12} sm={6} md={4} key={p.id}>
              <ProductCard product={p} />
            </Grid>
          ))}
        </Grid>
      </Box>

      <CartDrawer open={openCart} onClose={() => setOpenCart(false)} />
    </Box>
  );
}