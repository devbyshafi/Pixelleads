import Cart from "./Cart";

export const metadata = { title: "Your cart", robots: { index: false, follow: false } };

export default function CartPage() {
  return <Cart />;
}
