import { useMemo, useState } from "react";
import "./App.css";
import ListOfUsers from "./components/ListOfUsers";
import { SortBy } from "./const";
import { useQueryClient } from "@tanstack/react-query";
import { useUsers } from "./hooks/useUsers";
import { User } from "./types";


function App() {
  const queryClient = useQueryClient();
  const { users, error, refetch, fetchNextPage, hasNextPage, loading } = useUsers()

  const [showColors, setShowColors] = useState(false);
  const [sorting, setSorting] = useState<SortBy>(SortBy.NONE);
  const [filterCountry, setFilterCountry] = useState<string | null>(null);

  //const originalUsers = useRef<User[]>([])

  const handleToggleColors = () => {
    setShowColors(!showColors);
  };

  const handleToggleOrder = () => {
    const newSortingValue =
      sorting === SortBy.NONE ? SortBy.COUNTRY : SortBy.NONE;
    setSorting(newSortingValue);
  };

  const filteredUsers = useMemo(() => {
    console.log("users filtered");

    return typeof filterCountry === "string" && filterCountry.length > 0
      ? users.filter((user) =>
          user.location.country
            .toLowerCase()
            .includes(filterCountry.toLowerCase())
        )
      : users;
  }, [filterCountry, users]);

  const sortedUsers = useMemo(() => {
    console.log("users sortered");

    switch (sorting) {
      case SortBy.NAME:
        return filteredUsers.toSorted((a, b) =>
          a.name.first.localeCompare(b.name.first)
        );
      case SortBy.COUNTRY:
        return filteredUsers.toSorted((a, b) =>
          a.location.country.localeCompare(b.location.country)
        );
      case SortBy.LAST:
        return filteredUsers.toSorted((a, b) =>
          a.name.last.localeCompare(b.name.last)
        );
    }
    return filteredUsers;
  }, [filteredUsers, sorting]);

  const handleDeleteUser = (id: string) => {
    queryClient.setQueryData(["users"], (oldData: any) => {
      if (!oldData) return oldData;

      return {
        ...oldData,
        pages: oldData.pages.map((page: any) => ({
          ...page,
          users: page.users.filter((user: User) => user.login.uuid !== id),
        })),
      };
    });
  };

  const handleResetUsers = async () => {
    await refetch();
  };

  const handleChangeSort = (sort: SortBy) => {
    setSorting(sort);
  };

  return (
    <>
      <h1>Prueba técnica</h1>
      <header
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "4px",
          alignItems: "center",
          marginBottom: "45px",
        }}
      >
        <button onClick={handleToggleColors}>Colorear files</button>
        <button onClick={handleToggleOrder}>
          {sorting === SortBy.COUNTRY
            ? "No ordenar por país"
            : "Ordenar por país"}
        </button>
        <button onClick={handleResetUsers}>Resetear estado</button>
        <input
          onChange={(e) => setFilterCountry(e.target.value)}
          type="text"
          placeholder="Filtra por país"
        />
      </header>
      <main>
        {users.length > 0 && (
          <ListOfUsers
            handleChangeSort={handleChangeSort}
            handleDeleteUser={handleDeleteUser}
            showColors={showColors}
            users={sortedUsers}
          />
        )}

        {loading && !error && <strong>Cargando...</strong>}

        {error && <p>Ha ocurrido un error</p>}

        {!loading && !error && users.length === 0 && (
          <p>No se encontraron usuarios</p>
        )}

        {!loading && !error && hasNextPage && (
          <button onClick={() => fetchNextPage()}>Cargar mas resultados</button>
        )}
      </main>
    </>
  );
}

export default App;
