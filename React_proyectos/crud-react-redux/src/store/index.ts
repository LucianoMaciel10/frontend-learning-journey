import { configureStore, type Middleware } from "@reduxjs/toolkit";
import usersReducer, { rollbackUser } from './users/slice'
import { toast } from "sonner";

const persistanceLocalStorageMiddleware: Middleware = (store) => (next) => (action) => {
  next(action)
  localStorage.setItem('__redux__state__', JSON.stringify(store.getState()))
}

const syncWithDatabaseMiddleware: Middleware = (store) => (next) => (action) => {
  const { type, payload } = action

  const previousState = store.getState()
  
  next(action)

  if(type === 'users/deleteUserById') {
    const userToRemove = previousState.users.find(user => user.id === payload.id)

    fetch(`https://jsonplaceholder.typicode.com/users/${payload}`,
      {
        method: 'DELETE'
      }
    )
      .then(res => {
        if (res.ok) {
          toast.success(`Usuario ${payload} eliminado correctamente`)
        } else {
          throw new Error('Error al eliminar el usuario')
        }
      })
      .catch(() => {
        if (userToRemove) store.dispatch(rollbackUser(userToRemove))
        toast.error(`No se puedo eliminar el usuario ${payload}`)
      })
  }

  if(type === 'users/addNewUser') {
    fetch(`https://jsonplaceholder.typicode.com/users`,
      {
        method: 'POST',
        headers: {'Content-type': 'application/json'},
        body: JSON.stringify({
          name: payload.name,
          email: payload.email,
          github: payload.github
        })
      }
    )
      .then(res => {
        if (res.ok) {
          toast.success(`Usuario ${payload.name} agregado correctamente`)
        }
      })
      .catch((err) => {
        toast.error(`No se puedo agregar el usuario ${payload.name}`)
        console.log(err);
      })
  }
}

export const store = configureStore({
  reducer: {
    users: usersReducer
  },
  middleware: (getDefaultMiddleware) => {
    return getDefaultMiddleware().concat(persistanceLocalStorageMiddleware, syncWithDatabaseMiddleware)
  }
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch