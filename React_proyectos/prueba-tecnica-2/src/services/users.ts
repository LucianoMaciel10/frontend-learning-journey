import { QueryFunctionContext } from "@tanstack/react-query";
import { User } from "../types";

export async function fetchUsers({
  pageParam = 1,
}: QueryFunctionContext): Promise<{ users: User[]; nextPage: number }> {
  const response = await fetch(
    `https://randomuser.me/api?results=10&seed=semilla&page=${pageParam}`
  );
  const data = await response.json();

  const currentPage = data.info.page;
  const nextPage = currentPage > 2 ? undefined : currentPage + 1;

  return {
    users: data.results,
    nextPage,
  };
}
