"use client";
import Image from "next/image";
import React, { useState, useEffect } from "react";
import { useCart } from "../../context/cart-context";
import { useSelectedProduct } from "../../context/selected-product-context";
import { Product, CoffeeVariant } from "../../(routes)/menu/productlist/types";

type ProductCardProps = {
  id: number;
  title: string;
  curPrice: number;
  prevPrice?: number;
  image?: string;
  description?: string;
  showDescription?: boolean;
  coffeeVariants?: CoffeeVariant[];
  product: Product;
};

const FALLBACK_IMAGE = "/images/icon.jpg";

function normalizeImageSrc(src?: string) {
  const cleaned = src?.replace("../../public", "").trim();
  return cleaned || FALLBACK_IMAGE;
}

export default function ProductCard({
  id,
  title,
  curPrice,
  image = "",
  description,
  showDescription = false,
  coffeeVariants,
  product,
}: ProductCardProps) {
  const { cart, updateCartItem } = useCart();
  const { selectedProductState, setSelectedProduct } = useSelectedProduct();

  const cartItem = cart.find((item) => item.id === id);
  const [imgSrc, setImgSrc] = useState(() => normalizeImageSrc(image));

  useEffect(() => {
    setImgSrc(normalizeImageSrc(image));
  }, [image]);

  const isSelectedProduct = selectedProductState.selectedProduct?.productId === id;

  const [selectedVariant, setSelectedVariant] = useState<number>(() => {
    if (isSelectedProduct && selectedProductState.selectedVariantIndex !== null) {
      return selectedProductState.selectedVariantIndex;
    }
    if (cartItem?.variantName && coffeeVariants) {
      const cartVariantIndex = coffeeVariants.findIndex((v) => v.name === cartItem.variantName);
      if (cartVariantIndex >= 0) return cartVariantIndex;
    }
    return 0;
  });

  useEffect(() => {
    if (isSelectedProduct && selectedProductState.selectedVariantIndex !== null && selectedProductState.selectedVariantIndex !== selectedVariant) {
      setSelectedVariant(selectedProductState.selectedVariantIndex);
    }
  }, [isSelectedProduct, selectedProductState.selectedVariantIndex, selectedVariant]);

  const productQuantity = cartItem ? cartItem.quantity : 0;

  const handleError = () => {
    if (imgSrc !== FALLBACK_IMAGE) {
      setImgSrc(FALLBACK_IMAGE);
    }
  };

  const getCurrentPrice = () => {
    if (coffeeVariants && coffeeVariants.length > 0) {
      return coffeeVariants[selectedVariant].price;
    }
    return curPrice;
  };


  // React.useEffect(() => {
  //   if (cartItem?.variantName && coffeeVariants) {
  //     const cartVariantIndex = coffeeVariants.findIndex(
  //       (v) => v.name === cartItem.variantName,
  //     );
  //     if (cartVariantIndex >= 0 && cartVariantIndex !== selectedVariant) {
  //       setSelectedVariant(cartVariantIndex);
  //     }
  //   }
  // }, [cartItem?.variantName, coffeeVariants, selectedVariant]);

  const handleVariantChange = (newVariantIndex: number) => {
    setSelectedVariant(newVariantIndex);
    setSelectedProduct(product, newVariantIndex); 

 
    if (cartItem && coffeeVariants) {
      const newVariant = coffeeVariants[newVariantIndex];
      updateCartItem({
        id,
        title: `${title} ( ${newVariant.name} )`, 
        price: newVariant.price,
        image,
        quantity: cartItem.quantity, 
        variantName: newVariant.name,
      });
    }
  };

  const handleAddToCart = () => {
    const quantityToAdd = 1; 
    const currentVariant = coffeeVariants ? coffeeVariants[selectedVariant] : null;

    updateCartItem({
      id,
      title: currentVariant ? `${title} ( ${currentVariant.name} )` : title,
      price: getCurrentPrice(),
      image,
      quantity: productQuantity + quantityToAdd,
      variantName: currentVariant?.name,
    });
  };

  const handleIncrease = () => {
    const newQuantity = productQuantity + 1;
    const currentVariant = coffeeVariants
      ? coffeeVariants[selectedVariant]
      : null;
    updateCartItem({
      id,
      title: currentVariant ? `${title} ( ${currentVariant.name} )` : title,
      price: getCurrentPrice(),
      image,
      quantity: newQuantity,
      variantName: currentVariant?.name,
    });
  };

  const handleDecrease = () => {
    const newQuantity = productQuantity > 0 ? productQuantity - 1 : 0;
    const currentVariant = coffeeVariants
      ? coffeeVariants[selectedVariant]
      : null;
    updateCartItem({
      id,
      title: currentVariant ? `${title} ( ${currentVariant.name} )` : title,
      price: getCurrentPrice(),
      image,
      quantity: newQuantity,
      variantName: currentVariant?.name,
    });
  };

  return (
    <article className="flex flex-row gap-3 p-2.5 rounded-2xl outline-[1px] bg-[#f9ebcf] outline-[#DAD2C9]">
      <Image
        src={imgSrc}
        width={100}
        height={100}
        alt={title || "product image"}
        className="rounded-[10px] h-26 w-26 shrink-0 object-cover"
        onError={handleError}
      />
      <div className="flex flex-col justify-between w-full">
        <div className="flex flex-col gap-1 items-start">
          <span className="text-[#065b52] text-base font-bold">{title}</span>
          {showDescription && description ? (
            <span className="text-[#065b52] text-xs font-normal mb-2">
              {description}
            </span>
          ) : null}
          <span className="text-[#065b52] text-xs font-normal mb-4">

            {coffeeVariants && coffeeVariants.length > 0 ? (
              <span className="mt-2 mr-2 flex flex-row gap-2">
                {coffeeVariants.map((variant, index) => (
                  <button
                    key={index}
                    onClick={() => handleVariantChange(index)}
                    className={`px-2 py-1 rounded-lg text-xs font-bold transition-all ${
                      selectedVariant === index
                        ? "bg-[#065b52] text-white"
                        : "bg-[#DAD2C9] text-[#065b52] "
                    } ${
                      isSelectedProduct && selectedVariant === index
                        ? "ring-[#065b52]" 
                        : ""
                    }`}
                  >
                    {variant.name}: {variant.price.toLocaleString("fa-IR")} هزار
                    تومان
                  </button>
                ))}
              </span>
            ) : null}
          </span>
        </div>
        <div className="flex flex-row justify-between items-sart w-full">
          <div className="flex flex-col items-start gap-1">
            {/* <span className="text-orange-300 text-xs font-normal line-through"> */}
              {/* {prevPrice.toLocaleString("fa-IR")} */}
            {/* </span> */}
            {(!coffeeVariants || coffeeVariants.length === 0) && (
              <span className="text-[#065b52] text-xs font-bold ">
                {curPrice.toLocaleString("fa-IR")}
                <span className="px-0.5">هزار تومان</span>
              </span>
            )}
          </div>
          <div className="flex flex-row-reverse gap-2 items-center justify-between">
            {productQuantity > 0 ? (
              <>
                <button onClick={handleDecrease}>
                  <svg
                    width="24"
                    height="25"
                    viewBox="0 0 24 25"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path d="M5 13.5V11.5H19V13.5H5Z" fill="#795D4C" />
                  </svg>
                </button>
                <span className=" flex item-center justify-center pt-1">
                  {productQuantity.toLocaleString("fa-IR")}
                </span>
                <button onClick={handleIncrease}>
                  <svg
                    width="24"
                    height="25"
                    viewBox="0 0 24 25"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M11 14.5C11 13.9477 10.5523 13.5 10 13.5H6C5.44772 13.5 5 13.0523 5 12.5C5 11.9477 5.44772 11.5 6 11.5H10C10.5523 11.5 11 11.0523 11 10.5V6.5C11 5.94772 11.4477 5.5 12 5.5C12.5523 5.5 13 5.94772 13 6.5V10.5C13 11.0523 13.4477 11.5 14 11.5H18C18.5523 11.5 19 11.9477 19 12.5C19 13.0523 18.5523 13.5 18 13.5H14C13.4477 13.5 13 13.9477 13 14.5V18.5C13 19.0523 12.5523 19.5 12 19.5C11.4477 19.5 11 19.0523 11 18.5V14.5Z"
                      fill="#795D4C"
                    />
                  </svg>
                </button>
              </>
            ) : (
              <button
                onClick={handleAddToCart}
                className="bg-[#bb5327] text-white px-2 py-1 rounded-lg flex flex-row gap-1.5 items-center text-sm font-bold"
              >
                افزودن
                <svg
                  className="w-2.5 h-2.5"
                  xmlns="http://www.w3.org/2000/svg"
                  version="1.1"
                  id="Capa_1"
                  viewBox="0 0 309.059 309.059"
                  fill="#ffffff"
                >
                  <g>
                    <g>
                      <path d="M280.71,126.181h-97.822V28.338C182.889,12.711,170.172,0,154.529,0S126.17,12.711,126.17,28.338    v97.843H28.359C12.722,126.181,0,138.903,0,154.529c0,15.621,12.717,28.338,28.359,28.338h97.811v97.843    c0,15.632,12.711,28.348,28.359,28.348c15.643,0,28.359-12.717,28.359-28.348v-97.843h97.822    c15.632,0,28.348-12.717,28.348-28.338C309.059,138.903,296.342,126.181,280.71,126.181z" />
                    </g>
                  </g>
                </svg>
              </button>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}