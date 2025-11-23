import { useInfiniteQuery } from "@tanstack/react-query";
import { fetchUsers } from "../services/users";
import { User } from "../types";

export const useUsers = () => {
  const {
    isLoading: loading,
    isError: error,
    data,
    refetch,
    fetchNextPage,
    hasNextPage,
  } = useInfiniteQuery<{ users: User[]; nextPage?: number }>({
    queryKey: ["users"],
    queryFn: fetchUsers,
    getNextPageParam: (lastPage) => lastPage.nextPage,
    initialPageParam: 1,
  });

  return {
    loading,
    error,
    users:  data?.pages?.flatMap((user) => user.users) ?? [],
    refetch,
    fetchNextPage,
    hasNextPage,
  };
};
