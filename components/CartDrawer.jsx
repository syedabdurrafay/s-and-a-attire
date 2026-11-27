"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { useCart } from "@/context/CartContext";
import { formatPKR, getProductImage, products } from "@/data/products";

// WhatsApp number in international format (no +, no spaces, no leading 0)
const WHATSAPP_NUMBER = "923102275215";

const EMPTY_FORM = { name: "", phone: "", city: "", address: "", note: "" };

// Find the real product for a cart item so we can use its photo
function findProduct(item) {
  return (
    products.find((p) => p.slug === item.slug) ||
    products.find((p) => p.name === item.name) ||
    null
  );
}

function getItemImage(item) {
  const p = findProduct(item);
  if (p) return getProductImage(p);
  return item.image || null;
}

export default function CartDrawer() {
  const cart = useCart();
  const { items, isOpen, setIsOpen, removeItem, updateQty, subtotal } = cart;

  const [step, setStep] = useState("cart"); // "cart" | "checkout"
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});

  // Always return to the cart view when the drawer is closed
  useEffect(() => {
    if (!isOpen) {
      const t = setTimeout(() => setStep("cart"), 300);
      return () => clearTimeout(t);
    }
  }, [isOpen]);

  // If the cart becomes empty, go back to the cart view
  useEffect(() => {
    if (items.length === 0) setStep("cart");
  }, [items.length]);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    if (errors[name]) setErrors((er) => ({ ...er, [name]: undefined }));
  }

  function validate() {
    const er = {};
    if (!form.name.trim()) er.name = "Please enter your name";
    const digits = form.phone.replace(/\D/g, "");
    if (digits.length < 10 || digits.length > 13)
      er.phone = "Enter a valid phone number";
    if (!form.city.trim()) er.city = "Please enter your city";
    if (form.address.trim().length < 8)
      er.address = "Please enter your complete address";
    setErrors(er);
    return Object.keys(er).length === 0;
  }

  function buildMessage() {
    const origin = window.location.origin;

    const lines = items.map((item, i) => {
      const img = getItemImage(item);
      const photo = img ? `\n   Photo: ${origin}${img}` : "";

      return `${i + 1}. ${item.name}\n   Size: ${item.size} | Qty: ${item.qty} | ${formatPKR(
        item.price * item.qty
      )}${photo}`;
    });

    return [
      "*NEW ORDER*",
      "",
      "*Customer Details*",
      `Name: ${form.name.trim()}`,
      `Phone: ${form.phone.trim()}`,
      `City: ${form.city.trim()}`,
      `Address: ${form.address.trim()}`,
      form.note.trim() ? `Note: ${form.note.trim()}` : null,
      "",
      "*Order Items*",
      ...lines,
      "",
      `*Subtotal: ${formatPKR(subtotal)}*`,
      "Payment: Cash on Delivery",
      "",
      "Please confirm my order. Thank you!",
    ]
      .filter((l) => l !== null)
      .join("\n");
  }

  function handleSendOrder(e) {
    e.preventDefault();
    if (!validate()) return;

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      buildMessage()
    )}`;
    window.open(url, "_blank", "noopener,noreferrer");

    // Clear the bag after sending (only if your CartContext has clearCart)
    if (typeof cart.clearCart === "function") cart.clearCart();

    setForm(EMPTY_FORM);
    setIsOpen(false);
  }

  const inputClass = (field) =>
    `w-full border px-3 py-2.5 text-sm bg-paper focus:outline-none focus:border-ink transition-colors ${
      errors[field] ? "border-red-500" : "border-ink/20"
    }`;

  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 bg-ink/50 z-50"
          onClick={() => setIsOpen(false)}
          aria-hidden="true"
        />
      )}
      <aside
        className={`fixed top-0 right-0 h-full w-full sm:w-[26rem] bg-paper z-50 shadow-2xl transition-transform duration-300 flex flex-col ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
        aria-hidden={!isOpen}
        role="dialog"
        aria-label="Shopping cart"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-ink/10">
          {step === "checkout" ? (
            <button
              onClick={() => setStep("cart")}
              className="font-mono text-xs uppercase tracking-widest2 hover:text-rust focus-ring"
            >
              &larr; Back to Bag
            </button>
          ) : (
            <h2 className="font-display text-lg">Your Bag ({items.length})</h2>
          )}
          <button
            onClick={() => setIsOpen(false)}
            className="focus-ring text-2xl leading-none"
            aria-label="Close cart"
          >
            &times;
          </button>
        </div>

        {/* ============ STEP 1: CART ============ */}
        {step === "cart" && (
          <>
            <div className="flex-1 overflow-y-auto px-6 py-4">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center gap-3 py-20">
                  <p className="text-ink/60">Your bag is empty.</p>
                  <Link
                    href="/shop"
                    onClick={() => setIsOpen(false)}
                    className="font-mono text-xs uppercase tracking-widest2 underline hover:text-rust focus-ring"
                  >
                    Start Shopping
                  </Link>
                </div>
              ) : (
                <ul className="flex flex-col gap-6">
                  {items.map((item) => {
                    const img = getItemImage(item);
                    return (
                      <li key={item.key} className="flex gap-4">
                        <div className="relative h-24 w-20 shrink-0 bg-paperDim overflow-hidden">
                          {img && (
                            <Image
                              src={img}
                              alt={item.name}
                              fill
                              className="object-cover"
                              sizes="80px"
                            />
                          )}
                        </div>
                        <div className="flex-1 flex flex-col">
                          <div className="flex items-start justify-between gap-2">
                            <p className="text-sm leading-snug">{item.name}</p>
                            <button
                              onClick={() => removeItem(item.key)}
                              className="text-ink/50 hover:text-rust focus-ring text-xs shrink-0"
                              aria-label={`Remove ${item.name}`}
                            >
                              Remove
                            </button>
                          </div>
                          <p className="text-ink/60 text-xs mt-1 font-mono">
                            Size {item.size}
                          </p>
                          <div className="flex items-center justify-between mt-auto pt-2">
                            <div className="flex items-center border border-ink/20">
                              <button
                                className="w-7 h-7 focus-ring"
                                onClick={() => updateQty(item.key, item.qty - 1)}
                                aria-label="Decrease quantity"
                              >
                                &minus;
                              </button>
                              <span className="w-7 text-center text-sm font-mono">
                                {item.qty}
                              </span>
                              <button
                                className="w-7 h-7 focus-ring"
                                onClick={() => updateQty(item.key, item.qty + 1)}
                                aria-label="Increase quantity"
                              >
                                +
                              </button>
                            </div>
                            <p className="font-mono text-sm">
                              {formatPKR(item.price * item.qty)}
                            </p>
                          </div>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>

            {items.length > 0 && (
              <div className="border-t border-ink/10 px-6 py-5">
                <div className="flex items-center justify-between font-mono text-sm mb-4">
                  <span>Subtotal</span>
                  <span>{formatPKR(subtotal)}</span>
                </div>
                <button
                  type="button"
                  onClick={() => setStep("checkout")}
                  className="block w-full text-center bg-ink text-paper py-3 font-mono text-xs uppercase tracking-widest2 hover:bg-rust transition-colors focus-ring"
                >
                  Checkout via WhatsApp
                </button>
                <p className="text-ink/50 text-xs mt-3 text-center">
                  Next, enter your delivery details. Your order is sent to us on
                  WhatsApp. Cash on Delivery.
                </p>
              </div>
            )}
          </>
        )}

        {/* ============ STEP 2: CHECKOUT FORM ============ */}
        {step === "checkout" && (
          <form
            onSubmit={handleSendOrder}
            className="flex-1 flex flex-col min-h-0"
            noValidate
          >
            <div className="flex-1 overflow-y-auto px-6 py-6 flex flex-col gap-5">
              <div>
                <h3 className="font-display text-xl">Delivery Details</h3>
                <p className="text-ink/60 text-xs mt-1">
                  We&apos;ll use these to deliver your order.
                </p>
              </div>

              <div>
                <label className="font-mono text-[11px] uppercase tracking-widest2 block mb-1.5">
                  Full Name *
                </label>
                <input
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  autoComplete="name"
                  placeholder="e.g. Ahmed Khan"
                  className={inputClass("name")}
                />
                {errors.name && (
                  <p className="text-red-600 text-xs mt-1">{errors.name}</p>
                )}
              </div>

              <div>
                <label className="font-mono text-[11px] uppercase tracking-widest2 block mb-1.5">
                  Phone Number *
                </label>
                <input
                  name="phone"
                  type="tel"
                  inputMode="tel"
                  value={form.phone}
                  onChange={handleChange}
                  autoComplete="tel"
                  placeholder="03XX XXXXXXX"
                  className={inputClass("phone")}
                />
                {errors.phone && (
                  <p className="text-red-600 text-xs mt-1">{errors.phone}</p>
                )}
              </div>

              <div>
                <label className="font-mono text-[11px] uppercase tracking-widest2 block mb-1.5">
                  City *
                </label>
                <input
                  name="city"
                  value={form.city}
                  onChange={handleChange}
                  autoComplete="address-level2"
                  placeholder="e.g. Karachi"
                  className={inputClass("city")}
                />
                {errors.city && (
                  <p className="text-red-600 text-xs mt-1">{errors.city}</p>
                )}
              </div>

              <div>
                <label className="font-mono text-[11px] uppercase tracking-widest2 block mb-1.5">
                  Complete Address *
                </label>
                <textarea
                  name="address"
                  rows={3}
                  value={form.address}
                  onChange={handleChange}
                  autoComplete="street-address"
                  placeholder="House / flat no, street, area, landmark"
                  className={`${inputClass("address")} resize-none`}
                />
                {errors.address && (
                  <p className="text-red-600 text-xs mt-1">{errors.address}</p>
                )}
              </div>

              <div>
                <label className="font-mono text-[11px] uppercase tracking-widest2 block mb-1.5">
                  Note (optional)
                </label>
                <textarea
                  name="note"
                  rows={2}
                  value={form.note}
                  onChange={handleChange}
                  placeholder="Any special instructions"
                  className={`${inputClass("note")} resize-none`}
                />
              </div>
            </div>

            <div className="border-t border-ink/10 px-6 py-5">
              <div className="flex items-center justify-between font-mono text-sm mb-4">
                <span>Total ({items.length} items)</span>
                <span>{formatPKR(subtotal)}</span>
              </div>
              <button
                type="submit"
                className="w-full bg-[#25D366] text-white py-3 font-mono text-xs uppercase tracking-widest2 hover:brightness-95 transition focus-ring"
              >
                Send Order on WhatsApp
              </button>
              <p className="text-ink/50 text-xs mt-3 text-center">
                WhatsApp will open with your order ready. Just press Send.
              </p>
            </div>
          </form>
        )}
      </aside>
    </>
  );
}