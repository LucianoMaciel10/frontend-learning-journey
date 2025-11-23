const updateLocaleStorage = (state) => {
  localStorage.setItem('cart', JSON.stringify(state))
}

export const cartInitialState = JSON.parse(localStorage.getItem('cart')) || []
export const cartReducer = (state, action) => {
  const { type: actionType, payload: actionPayload } = action

  switch (actionType) {

    case 'ADD_TO_CART': {
      const { id } = actionPayload
      const estaEnElCarrito = state.findIndex(item => item.id === id)
      if (estaEnElCarrito >= 0) {
        const newState = structuredClone(state)
        newState[estaEnElCarrito].quantity++
        updateLocaleStorage(newState)
        return newState
      }

      const newState = [
        ...state,
        {
          ...actionPayload,
          quantity: 1
        }
      ]

      updateLocaleStorage(newState)
      return newState
    }

    case 'REMOVE_FROM_CART': {
      const { id } = actionPayload
      const newState = state.filter(prod => prod.id !== id)
      updateLocaleStorage(newState)
      return newState
    }

    case 'CLEAR_CART': {
      updateLocaleStorage([])
      return []
    }

  }

  return state
}