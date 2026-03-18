/**
 * Contexto del carrito: estado global para ítems y total
 * Compatible con persistencia en localStorage
 */
import { createContext, useContext, useReducer, useCallback } from 'react'

const CartContext = createContext(null)

const initialState = {
  items: [], // { id, nombre, codigo, precio, cantidad, imagen }
}

function cartReducer(state, action) {
  switch (action.type) {
    case 'ADD': {
      const existing = state.items.find((i) => i.id === action.payload.id)
      if (existing) {
        return {
          items: state.items.map((i) =>
            i.id === action.payload.id ? { ...i, cantidad: i.cantidad + (action.payload.cantidad || 1) } : i
          ),
        }
      }
      return {
        items: [...state.items, { ...action.payload, cantidad: action.payload.cantidad || 1 }],
      }
    }
    case 'REMOVE':
      return { items: state.items.filter((i) => i.id !== action.payload.id) }
    case 'UPDATE_QTY': {
      const { id, cantidad } = action.payload
      if (cantidad <= 0) return { items: state.items.filter((i) => i.id !== id) }
      return {
        items: state.items.map((i) => (i.id === id ? { ...i, cantidad } : i)),
      }
    }
    case 'CLEAR':
      return initialState
    default:
      return state
  }
}

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(cartReducer, initialState)

  const addItem = useCallback((product, cantidad = 1) => {
    dispatch({
      type: 'ADD',
      payload: {
        id: product.id,
        nombre: product.nombre,
        codigo: product.codigo,
        precio: product.precioOferta ?? product.precio,
        cantidad,
        imagen: product.imagen,
      },
    })
  }, [])

  const removeItem = useCallback((id) => {
    dispatch({ type: 'REMOVE', payload: { id } })
  }, [])

  const updateQty = useCallback((id, cantidad) => {
    dispatch({ type: 'UPDATE_QTY', payload: { id, cantidad } })
  }, [])

  const clearCart = useCallback(() => {
    dispatch({ type: 'CLEAR' })
  }, [])

  const count = state.items.reduce((acc, i) => acc + i.cantidad, 0)
  const total = state.items.reduce((acc, i) => acc + i.precio * i.cantidad, 0)

  return (
    <CartContext.Provider
      value={{
        items: state.items,
        count,
        total,
        addItem,
        removeItem,
        updateQty,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used within CartProvider')
  return ctx
}
