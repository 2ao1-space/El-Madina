"use client";

import { CartItem, DEMO_PRODUCTS, Panel } from "@/types/header-types";
import { Equal } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { ActionBtn } from "../common/ActionBtn";
import { CartModal } from "../cart/CartModal";

export default function Header() {
  const [activePanel, setActivePanel] = useState<Panel>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLElement>(null);

  const handlePanel = (panel: Panel) => {
    setActivePanel((p) => {
      return p === panel ? null : panel;
    });
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Node;
      const clickInsidePanel = panelRef.current?.contains(target);
      const clickInsideHeader = headerRef.current?.contains(target);

      if (!clickInsideHeader && !clickInsidePanel) {
        setActivePanel(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const [cart, setCart] = useState<CartItem[]>([
    ...DEMO_PRODUCTS.slice(0, 3).map((product) => ({
      ...product,
      quantity: 1,
    })),
  ]);

  return (
    <>
      <header
        ref={headerRef}
        className="fixed top-0 left-0 w-full z-50 bg-background/90 backdrop-blur-md border-b border-border px-8 py-4"
      >
        <div className="container mx-auto flex items-center justify-center">
          <div className="w-1/3 flex items-center justify-start">logo</div>
          <div className="w-1/3 flex items-center justify-center">nav</div>

          <div className="w-1/3 flex items-center justify-end gap-1 md:gap-2 lg:gap-4">
            <ActionBtn
              handlePanel={() => handlePanel("search")}
              activePanel={activePanel}
              title={"بحث"}
            />
            <ActionBtn
              handlePanel={() => handlePanel("user")}
              activePanel={activePanel}
              title={"حساب"}
            />
            <ActionBtn
              handlePanel={() => handlePanel("cart")}
              activePanel={activePanel}
              title={`شنطتك [${cart.length}]`}
            />
            <ActionBtn
              handlePanel={() => handlePanel("menu")}
              activePanel={activePanel}
              title={<Equal />}
            />
          </div>
        </div>
      </header>

      <div ref={panelRef} className="relative z-52">
        {activePanel === "search" && (
          <div className="absolute z-40 top-10">search</div>
        )}
        {activePanel === "user" && (
          <div className="absolute z-40 top-10">user</div>
        )}
        {activePanel === "cart" && <CartModal cart={cart} setCart={setCart} />}
        {activePanel === "menu" && (
          <div className="absolute z-40 top-10">menu</div>
        )}
      </div>
    </>
  );
}
