"use client"
import { productsDummyData, userDummyData } from "@/assests/assests";
import { useUser } from "@clerk/nextjs";
import type { UserResource } from "@clerk/types";
import { useRouter } from "next/navigation";
import { createContext, useContext, useEffect, useState, ReactNode } from "react";


export interface Product {
  _id: string;
  userId: string;
  name: string;
  description: string;
  price: number;
  offerPrice: number;
  image: string[];
  category: string;
  date: number | string;
   __v: number;
}

export interface User {
  id: string;
  name: string;
  email: string;
  imageUrl?: string;
  __v?: number;
}

interface AppContextType {
  currency: string | undefined;
  router: ReturnType<typeof useRouter>;
  isSeller: boolean;
  user: UserResource | null | undefined; 
  setIsSeller: React.Dispatch<React.SetStateAction<boolean>>;
  userData: User | false;
  fetchUserData: () => Promise<void>;
  products: Product[];
  fetchProductData: () => Promise<void>;
  cartItems: Record<string, number>;
  setCartItems: React.Dispatch<React.SetStateAction<Record<string, number>>>;
  addToCart: (itemId: string) => Promise<void>;
  updateCartQuantity: (itemId: string, quantity: number) => Promise<void>;
  getCartCount: () => number;
  getCartAmount: () => number;
}

interface AppProviderProps {
  children: ReactNode;
}


export const AppContext = createContext<AppContextType | undefined>(undefined);

export const useAppContext = (): AppContextType => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useAppContext must be used within AppContextProvider");
  }
  return context;
};

// ----------------- Provider -----------------
export const AppContextProvider = ({ children }: AppProviderProps) => {
  const currency = process.env.NEXT_PUBLIC_CURRENCY;
  const router = useRouter();

  const {user} = useUser()

  const [products, setProducts] = useState<Product[]>([]);
  const [userData, setUserData] = useState<User | false>(false);
  const [isSeller, setIsSeller] = useState(true);
  const [cartItems, setCartItems] = useState<Record<string, number>>({});

  const fetchProductData = async () => {
    setProducts(productsDummyData);
  };

  const fetchUserData = async () => {
    const transformedUser: User = {
      id: userDummyData._id,
      name: userDummyData.name,
      email: userDummyData.email,
      imageUrl: userDummyData.imageUrl,
      __v: userDummyData.__v,
    };
    setUserData(transformedUser);
  };

  const addToCart = async (itemId: string) => {
    const cartData: Record<string, number> = { ...cartItems };

    if (cartData[itemId]) {
      cartData[itemId] += 1;
    } else {
      cartData[itemId] = 1;
    }
    setCartItems(cartData);
  };

  const updateCartQuantity = async (itemId: string, quantity: number) => {
    const cartData: Record<string, number> = { ...cartItems };

    if (quantity === 0) {
      delete cartData[itemId];
    } else {
      cartData[itemId] = quantity;
    }
    setCartItems(cartData);
  };

  const getCartCount = () => {
    let totalCount = 0;
    for (const itemId in cartItems) {
      if (cartItems[itemId] > 0) {
        totalCount += cartItems[itemId];
      }
    }
    return totalCount;
  };

  const getCartAmount = () => {
    let totalAmount = 0;
    for (const itemId in cartItems) {
      const itemInfo = products.find((product) => product._id === itemId);
      if (itemInfo) {
        totalAmount += itemInfo.offerPrice * cartItems[itemId];
      }
    }
    return Math.floor(totalAmount * 100) / 100;
  };

  useEffect(() => {
    fetchProductData();
  }, []);

  useEffect(() => {
    fetchUserData();
  }, []);

  const value: AppContextType = {
    user,
    currency,
    router,
    isSeller,
    setIsSeller,
    userData,
    fetchUserData,
    products,
    fetchProductData,
    cartItems,
    setCartItems,
    addToCart,
    updateCartQuantity,
    getCartCount,
    getCartAmount,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};
