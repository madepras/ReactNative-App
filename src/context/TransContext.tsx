import React, { createContext, useContext, useReducer } from 'react';

const TransContext = createContext();

const initialState = {
  transactions: [], 
};

function reducer(state, action) {
  switch (action.type) {
    case 'ADD_TRANS':
      return {
        ...state,
        transactions: [...state.transactions, action.payload],
      };
    default:
      return state;
  }
}

export const TransProvider = ({ children }) => {
  const [state, dispatch] = useReducer(reducer, initialState);

  return (
    <TransContext.Provider value={{ state, dispatch }}>
      {children}
    </TransContext.Provider>
  );
};

export const useTrans = () => useContext(TransContext);
