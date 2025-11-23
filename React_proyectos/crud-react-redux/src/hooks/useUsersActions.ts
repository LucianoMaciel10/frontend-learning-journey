import { addNewUser, deleteUserById, editUserById, User, UserId, UserWhitId } from "../store/users/slice";
import { useAppDispatch } from "./store";

export const useUsersActions = () => {
  const dispatch = useAppDispatch();

  const addUser = ({ name, email, github }: User) => {
    dispatch(addNewUser({ name, email, github }));
  };

  const removeUser = (id: UserId) => {
    dispatch(deleteUserById(id));
  };

  const editUser = ({ id, name, email, github }: UserWhitId) => {
    dispatch(editUserById({ id, name, email, github }));
  }

  return { removeUser, addUser, editUser };
};
