"use client";

import { toast } from "sonner";
import { Button } from "../ui/button";
import { addToCart } from "@/services/cart.service";
import { Product } from "@/types/product.type";

export default function AddToCartButton({ product }: { product: Product }) {
  return (
    <Button
      variant={"destructive"}
      onClick={() => {
        toast.promise(() => addToCart(product._id), {
          loading: "Adding to cart...",
          success: () => {
            return `Added product ${product.name} in cart`;
          },
          error: `Add product failed`,
        });
      }}
    >
      Add to cart
    </Button>
  );
}
