const CART_KEY = "my_store_cart";
const CART_EVENT = "cart-updated";

export function getCart(): number[] {
  const raw = localStorage.getItem(CART_KEY);

  if (!raw) return [];

  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveCart(items: number[]) {
  localStorage.setItem(CART_KEY, JSON.stringify(items));
  window.dispatchEvent(new Event(CART_EVENT));
}

export function addToCart(productId: number) {
  const current = getCart();
  const updated = [...current, productId];
  saveCart(updated);
  return updated;
}

export function removeOneFromCart(productId: number) {
  const current = getCart();
  const index = current.findIndex((id) => id === productId);

  if (index === -1) return current;

  const updated = current.filter((_, i) => i !== index);
  saveCart(updated);
  return updated;
}

export function removeAllFromCart(productId: number) {
  const current = getCart();
  const updated = current.filter((id) => id !== productId);
  saveCart(updated);
  return updated;
}

export function clearCart() {
  saveCart([]);
}

export function subscribeToCartUpdates(callback: () => void) {
  window.addEventListener(CART_EVENT, callback);
  return () => window.removeEventListener(CART_EVENT, callback);
}