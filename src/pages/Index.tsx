import { useState } from "react";
import { Header } from "@/components/Header";
import { ProductGrid } from "@/components/ProductGrid";
import { Cart } from "@/components/Cart";
import { Footer } from "@/components/Footer";

export interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
  description: string;
  weight: string;
}

export interface CartItem extends Product {
  quantity: number;
}

const products: Product[] = [
  {
    id: 1,
    name: "Guayabas Dulces Premium",
    price: 12.99,
    image: "https://images.unsplash.com/photo-1577003833619-76bbd7f82948?w=400&h=300&fit=crop",
    description: "Guayabas maduras y dulces, perfectas para comer frescas",
    weight: "1 kg"
  },
  {
    id: 2,
    name: "Guayabas Orgánicas",
    price: 15.99,
    image: "https://images.unsplash.com/photo-1584464491033-06628f3a6b7b?w=400&h=300&fit=crop",
    description: "Guayabas cultivadas sin pesticidas, 100% orgánicas",
    weight: "1 kg"
  },
  {
    id: 3,
    name: "Guayabas para Mermelada",
    price: 9.99,
    image: "https://images.unsplash.com/photo-1571771019784-3ff35f4f4277?w=400&h=300&fit=crop",
    description: "Guayabas ideales para preparar mermeladas y conservas",
    weight: "2 kg"
  },
  {
    id: 4,
    name: "Guayabas Rojas",
    price: 14.50,
    image: "https://images.unsplash.com/photo-1590736969955-71cc94901144?w=400&h=300&fit=crop",
    description: "Variedad roja con sabor intenso y aroma tropical",
    weight: "1 kg"
  },
  {
    id: 5,
    name: "Guayabas Mini",
    price: 8.99,
    image: "https://images.unsplash.com/photo-1574663781405-d4b5c7c6c9b4?w=400&h=300&fit=crop",
    description: "Guayabas pequeñas, perfectas para snacks",
    weight: "500g"
  },
  {
    id: 6,
    name: "Mix de Guayabas",
    price: 18.99,
    image: "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=400&h=300&fit=crop",
    description: "Mezcla de diferentes variedades de guayabas",
    weight: "1.5 kg"
  }
];

const Index = () => {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  console.log("Index component rendered with cart items:", cartItems);

  const addToCart = (product: Product) => {
    console.log("Adding product to cart:", product);
    setCartItems(prevItems => {
      const existingItem = prevItems.find(item => item.id === product.id);
      if (existingItem) {
        return prevItems.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prevItems, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (productId: number) => {
    console.log("Removing product from cart:", productId);
    setCartItems(prevItems => prevItems.filter(item => item.id !== productId));
  };

  const updateQuantity = (productId: number, quantity: number) => {
    console.log("Updating quantity for product:", productId, "new quantity:", quantity);
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCartItems(prevItems =>
      prevItems.map(item =>
        item.id === productId ? { ...item, quantity } : item
      )
    );
  };

  const getTotalItems = () => {
    return cartItems.reduce((total, item) => total + item.quantity, 0);
  };

  const getTotalPrice = () => {
    return cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-yellow-50">
      <Header 
        cartItemsCount={getTotalItems()}
        onCartClick={() => setIsCartOpen(true)}
      />
      
      <main className="container mx-auto px-4 py-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-6xl font-bold text-green-800 mb-4">
            🥭 Guayabas Tropicales
          </h1>
          <p className="text-xl text-green-600 max-w-2xl mx-auto">
            Las mejores guayabas frescas y dulces, directamente del huerto a tu mesa
          </p>
        </div>

        <ProductGrid products={products} onAddToCart={addToCart} />
      </main>

      <Footer />

      <Cart
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        onRemoveItem={removeFromCart}
        onUpdateQuantity={updateQuantity}
        totalPrice={getTotalPrice()}
      />
    </div>
  );
};

export default Index;