import React from "react";
import { createRoot } from "react-dom/client";
import { CartProvider } from "@/lib/cart";
import { Header } from "@/components/layout/Header";
import { CategoryStack } from "@/components/home/CategoryStack";
import CartPage from "@/app/cart/page";

const header = document.getElementById("dlk-header");
if (header) createRoot(header).render(<CartProvider><Header /></CartProvider>);
const categories = document.getElementById("dlk-category-stack");
if (categories) createRoot(categories).render(<CategoryStack />);
const cart = document.getElementById("dlk-cart");
if (cart) createRoot(cart).render(<CartProvider><CartPage /></CartProvider>);

const storageKey = "dlk_cart_items";
function items() {
  try { const data = JSON.parse(localStorage.getItem(storageKey) || "[]"); return Array.isArray(data) ? data.filter(x => x && typeof x.slug === "string" && Number.isSafeInteger(x.quantity) && x.quantity > 0) : []; }
  catch { return []; }
}
function refresh() {
  const cart = items();
  document.querySelectorAll<HTMLElement>("[data-cart-count]").forEach(el => {
    const count = cart.find(x => x.slug === el.dataset.cartCount)?.quantity || 0;
    el.textContent = count ? count + " in cart" : "Price on request";
  });
  const quote = document.querySelector<HTMLInputElement>("[name=cart_items]");
  if (quote) {
    const cartList = document.getElementById("quote-items");
    quote.value = JSON.stringify(cart.map(({slug,quantity}) => ({slug,quantity})));
    if (cartList) {
      cartList.replaceChildren(...cart.map(item => {
        const li = document.createElement("li");
        li.textContent = item.name + " × " + item.quantity;
        li.className = "border-b border-line py-2";
        return li;
      }));
    }
    const fallback = document.getElementById("quote-empty");
    if (fallback) fallback.hidden = cart.length > 0;
    const category = document.querySelector<HTMLSelectElement>("#category");
    if (category) category.required = cart.length === 0;
    const quantity = document.querySelector<HTMLInputElement>("#quantity");
    if (quantity) quantity.required = cart.length === 0;
    const single = document.getElementById("quote-single");
    if (single) single.hidden = cart.length > 0;
  }
}
document.addEventListener("click", event => {
  const button = (event.target as HTMLElement).closest<HTMLButtonElement>("[data-add-product]");
  if (!button) return;
  const slug = button.dataset.addProduct!;
  const name = button.dataset.productName!;
  const cart = items();
  const existing = cart.find(item => item.slug === slug);
  if (existing) existing.quantity = Math.min(99999, existing.quantity + 1);
  else cart.push({slug,name,quantity:1});
  try {
    localStorage.setItem(storageKey, JSON.stringify(cart));
    window.dispatchEvent(new Event("dlk-cart-change"));
    button.textContent = "Added to cart";
    refresh();
  } catch { button.textContent = "Cart unavailable"; }
});
window.addEventListener("dlk-cart-change", refresh);
window.addEventListener("storage", refresh);
refresh();
