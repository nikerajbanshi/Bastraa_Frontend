"use client";

import { FaMinus, FaPlus, FaXmark } from "react-icons/fa6";
import { ORDERS_ROUTE, PRODUCTS_ROUTE } from "@/constants/routes";
import { useDispatch, useSelector } from "react-redux";
import Image from "next/image";
import Link from "next/link";
import { FaArrowRight, FaImage } from "react-icons/fa";
import {
  clearCart,
  decreaseQuantity,
  increaseQuantity,
  removeFromCart,
} from "@/redux/cart/cartSlice";
import { createOrder } from "@/api/orders";
import { toast } from "react-toastify";
import { useRouter } from "next/navigation";
import { ORDER_STATUS_PENDING } from "@/constants/order";

const CartPage = () => {
  const { products, totalPrice } = useSelector((state) => state.cart);
  const { user } = useSelector((state) => state.auth);

  const dispatch = useDispatch();
  const router = useRouter();

  // ✅ E-commerce Calculations with 20% Discount
  const subtotal = totalPrice;
  const discount = subtotal * 0.2; // 20% OFF
  const discountedSubtotal = subtotal - discount;
  const shipping = 200;
  const tax = discountedSubtotal * 0.13; // 13% VAT
  const total = Math.ceil(discountedSubtotal + tax + shipping);

  function remove(product) {
    if (confirm("Are you sure?")) {
      dispatch(removeFromCart(product));
    }
  }

  function checkout() {
    const orderItems = products.map((product) => ({
      product: product.id,
      quantity: product.quantity,
    }));

    const shippingAddress = user?.address;

    createOrder({
      orderItems,
      shippingAddress,
      totalPrice: total, // ✅ Correct total sent
    })
      .then(() => {
        router.push(`${ORDERS_ROUTE}?status=${ORDER_STATUS_PENDING}`);

        toast.success("Order created successfully.", {
          onClose: () => {
            dispatch(clearCart());
          },
        });
      })
      .catch((error) => {
        toast.error(error?.response?.data || "Something went wrong");
      });
  }

  return (
    <section className="bg-white py-8 dark:bg-gray-900 md:py-16">
      <div className="mx-auto container px-4">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white sm:text-2xl">
          Your cart items
        </h2>

        {products.length === 0 ? (
          <p className="mt-4">No items added to cart.</p>
        ) : (
          <div className="mt-6 lg:flex lg:items-start xl:gap-8">
            
            {/* CART ITEMS */}
            <div className="w-full lg:max-w-2xl xl:max-w-4xl space-y-6">
              {products.map((product) => {
                const originalItemTotal = product.price * product.quantity;
                const discountedItemTotal = Math.ceil(originalItemTotal * 0.8);

                return (
                  <div
                    key={product.id}
                    className="rounded-lg border bg-white p-4 shadow-sm dark:bg-gray-800"
                  >
                    <div className="md:flex md:items-center md:justify-between gap-6">

                      <Link href={`${PRODUCTS_ROUTE}/${product.id}`}>
                        {product.imageUrls?.length > 0 ? (
                          <Image
                            className="h-20 w-20 object-contain"
                            src={product.imageUrls[0]}
                            alt={product.name}
                            height={200}
                            width={200}
                          />
                        ) : (
                          <FaImage className="h-20 w-20 text-gray-400" />
                        )}
                      </Link>

                      {/* Quantity Controls */}
                      <div className="flex items-center gap-3">
                        <button
                          onClick={() => dispatch(decreaseQuantity(product))}
                          disabled={product.quantity === 1}
                          className="px-2 py-1 border rounded"
                        >
                          <FaMinus />
                        </button>

                        <span>{product.quantity}</span>

                        <button
                          onClick={() => dispatch(increaseQuantity(product))}
                          className="px-2 py-1 border rounded"
                        >
                          <FaPlus />
                        </button>
                      </div>

                      {/* Price Section */}
                      <div className="text-right">
                        <div className="line-through text-gray-400 text-sm">
                          Rs. {originalItemTotal}
                        </div>
                        <div className="text-red-600 font-bold">
                          Rs. {discountedItemTotal}
                        </div>
                      </div>

                      {/* Remove Button */}
                      <button
                        onClick={() => remove(product)}
                        className="text-red-600 flex items-center gap-1"
                      >
                        <FaXmark />
                        Remove
                      </button>
                    </div>

                    <div className="mt-2 font-medium">{product.name}</div>
                  </div>
                );
              })}
            </div>

            {/* ORDER SUMMARY */}
            <div className="mt-6 lg:mt-0 lg:w-96">
              <div className="rounded-lg border bg-white p-6 shadow-sm dark:bg-gray-800">
                <p className="text-xl font-semibold mb-4">Order Summary</p>

                <div className="space-y-3 text-sm">

                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span>Rs. {subtotal}</span>
                  </div>

                  <div className="flex justify-between text-green-600">
                    <span>Discount (20%)</span>
                    <span>- Rs. {Math.ceil(discount)}</span>
                  </div>

                  <div className="flex justify-between">
                    <span>Shipping</span>
                    <span>Rs. {shipping}</span>
                  </div>

                  <div className="flex justify-between">
                    <span>Tax (13%)</span>
                    <span>Rs. {Math.ceil(tax)}</span>
                  </div>

                  <div className="flex justify-between border-t pt-3 font-bold text-base">
                    <span>Total</span>
                    <span>Rs. {total}</span>
                  </div>

                </div>

                <button
                  onClick={checkout}
                  className="w-full mt-6 bg-primary text-white py-2 rounded-lg hover:bg-blue-600"
                >
                  Proceed to Checkout
                </button>

                <div className="flex justify-center mt-4 text-sm">
                  <Link
                    href={PRODUCTS_ROUTE}
                    className="text-primary-700 underline flex items-center gap-1"
                  >
                    Continue Shopping <FaArrowRight />
                  </Link>
                </div>

              </div>
            </div>

          </div>
        )}
      </div>
    </section>
  );
};

export default CartPage;
