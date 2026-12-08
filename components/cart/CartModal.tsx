"use client";
import { CartItem } from "@/types/header-types";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useCartModal } from "../../hooks/cart/useCartModal";

export function CartModal({
  cart,
  setCart,
}: {
  cart: CartItem[];
  setCart: React.Dispatch<React.SetStateAction<CartItem[]>>;
}) {
  const router = useRouter();
  const {
    increaseQuantity,
    decreaseQuantity,
    removeItem,
    formatPrice,
    subtotal,
  } = useCartModal({
    cart,
    setCart,
  });

  return (
    <div className="absolute z-40 top-15 bg-brand-soft p-4 left-20 max-w-md rounded-sm">
      <div className="space-y-2">
        {cart.length === 0 ? (
          <p className="text-center">Your cart is empty</p>
        ) : (
          cart.map((item) => (
            <div
              key={item.id}
              className="bg-card rounded-2xl p-2 flex gap-3 iitems-center"
            >
              <Image
                src={item.image}
                alt={item.name}
                width={60}
                height={60}
                className="w-22.5 h-22.5 object-cover rounded-sm"
              />
              <div className="flex-1 min-w-0 flex flex-col justify-between min-h-20.5">
                <div>
                  <p className="text-sm leading-tight">{item.name}</p>
                </div>
                <div className="flex items-center justify-start gap-4 mt-0">
                  <div className="flex items-center gap-2 bg-brand-soft rounded-full px-1 py-1">
                    <button
                      onClick={() => decreaseQuantity(item.id)}
                      className="w-5 h-5 flex justify-center items-center text-gray-600 hover:text-black bg-background rounded-full"
                    >
                      -
                    </button>
                    <span className="text-xs flex justify-center items-center  min-w-3 text-center">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => increaseQuantity(item.id)}
                      className="w-5 h-5 flex justify-center items-center text-gray-600 hover:text-black bg-background rounded-full"
                    >
                      +
                    </button>
                  </div>
                  <span className="text-sm">
                    {formatPrice(item.price * item.quantity)}
                  </span>
                </div>
              </div>

              <div className="relative shrink-0">
                <button
                  onClick={() => removeItem(item.id)}
                  className="absolute -top-1 -left-1 bg-brand-soft rounded-full w-6 h-6 shadow text-xs"
                  title="Remove item"
                >
                  x
                </button>
              </div>
            </div>
          ))
        )}
      </div>
      <div className="mt-3 space-y-2">
        <div className="flex justify-between items-end px-2 pt-2 text-sm mt-5">
          <span className="text-gray-500">الإجمالي</span>
          <span className="font-kaf text-2xl">{formatPrice(subtotal)}</span>
        </div>
        <p className="text-xs my-4 text-ink/60 rounded-full bg-card text-center py-1">
          رسوم التوصيل بتتحسب في صفحة إتمام الطلب.
        </p>
        <div className="flex items-center gap-4">
          <button
            disabled={cart.length === 0}
            onClick={() => router.push("/cart")}
            className="w-full bg-accent hover:bg-brand hover:text-white disabled:opecity-40 rounded-full py-3 text-sm transition"
          >
            إكمال الطلب{" "}
          </button>

          <button
            onClick={() => router.push("/menu")}
            className="w-full bg-card hover:bg-brand hover:text-white rounded-full py-3 text-sm transition"
          >
            إضافة منتج
          </button>
        </div>
      </div>
    </div>
  );
}
