import React, {
  createContext,
  useReducer,
  useContext,
  ReactNode,
  Dispatch,
} from 'react';

// ================= TYPES =================

type Product = {
  id: number;
  name: string;
  price: number;
  image?: string;
};

type CartItem = {
  product: Product;
  qty: number;
};

type CartState = {
  items: CartItem[];
};

type CartAction =
  | { type: 'ADD_ITEM'; payload: { product: Product } }
  | { type: 'REMOVE_ITEM'; payload: { productId: number } }
  | { type: 'CHANGE_QTY'; payload: { productId: number; qty: number } }
  | { type: 'CLEAR' };


type CartContextType = {
  state: CartState;
  dispatch: Dispatch<CartAction>;
};


export const CartContext = createContext<CartContextType | null>(null);


const initialState: CartState = {
  items: [],
};


function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case 'ADD_ITEM': {
      const { product } = action.payload;
      const existing = state.items.find(i => i.product.id === product.id);

      if (existing) {
        return {
          ...state,
          items: state.items.map(i =>
            i.product.id === product.id ? { ...i, qty: i.qty + 1 } : i
          ),
        };
      }
      return { ...state, items: [...state.items, { product, qty: 1 }] };
    }

    case 'REMOVE_ITEM': {
      const { productId } = action.payload;
      return {
        ...state,
        items: state.items.filter(i => i.product.id !== productId),
      };
    }

    case 'CHANGE_QTY': {
      const { productId, qty } = action.payload;
      return {
        ...state,
        items: state.items
          .map(i =>
            i.product.id === productId ? { ...i, qty } : i
          )
          .filter(i => i.qty > 0),
      };
    }

    case 'CLEAR':
      return initialState;

    default:
      return state;
  }
}


export const CartProvider = ({ children }: { children: ReactNode }) => {
  const [state, dispatch] = useReducer(cartReducer, initialState);
  return (
    <CartContext.Provider value={{ state, dispatch }}>
      {children}
    </CartContext.Provider>
  );
};


export const useCart = () => {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error("useCart must be used inside <CartProvider>");
  }
  return ctx;
};
