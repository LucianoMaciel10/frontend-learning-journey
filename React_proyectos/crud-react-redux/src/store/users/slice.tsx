import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export type UserId = string;

export interface User {
  name: string;
  email: string;
  github: string;
}

export interface UserWhitId extends User {
  id: UserId;
}

const DEFAULT_STATE = [
  {
    id: "1",
    name: "Carlos",
    email: "carlos@gmail.com",
    github: "Carlos208",
  },
  {
    id: "2",
    name: "Pablo",
    email: "Pablo@gmail.com",
    github: "Pablo536",
  },
  {
    id: "3",
    name: "Manuel",
    email: "Manuel@gmail.com",
    github: "Manuel757",
  },
  {
    id: "4",
    name: "Diego",
    email: "Diego@gmail.com",
    github: "Diego866",
  },
];

const initialState: UserWhitId[] = (() => {
  const persistedState = localStorage.getItem("__redux__state__");
  if (persistedState) {
    return JSON.parse(persistedState).users;
  }
  return DEFAULT_STATE;
})();

export const usersSlice = createSlice({
  name: "users",
  initialState,
  reducers: {
    deleteUserById: (state, action: PayloadAction<UserId>) => {
      const id = action.payload;
      return state.filter((user) => user.id !== id);
    },
    addNewUser: (state, action: PayloadAction<User>) => {
      const id = crypto.randomUUID();

      return [
        ...state,
        {
          id,
          ...action.payload,
        },
      ];
    },
    rollbackUser: (state, action: PayloadAction<UserWhitId>) => {
      const isUserAlredyDefined = state.some(
        (user) => user.id === action.payload.id
      );
      if (!isUserAlredyDefined) {
        return [...state, action.payload];
      }
    },
    editUserById: (state, action: PayloadAction<UserWhitId>) => {
      const user = state.findIndex(user => user.id === action.payload.id)

      const name = action.payload.name
      const github = action.payload.github
      const email = action.payload.email
      const id = action.payload.id

      state[user] = { 
        id, 
        name, 
        github, 
        email
      }
    }
  },
});

export default usersSlice.reducer;
export const { addNewUser, deleteUserById, rollbackUser, editUserById } = usersSlice.actions;
