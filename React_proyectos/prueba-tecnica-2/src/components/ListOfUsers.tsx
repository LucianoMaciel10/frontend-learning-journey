import { SortBy } from "../const";
import { type User } from "../types";

interface Props {
  users: User[]
  showColors: boolean
  handleDeleteUser: (id: string) => void
  handleChangeSort: (sort: SortBy) => void
}

function ListOfUsers({ users, showColors, handleDeleteUser, handleChangeSort }: Props) {
  return (
    <table style={{width: '100%'}}>
      <thead>
        <tr>
          <th>Foto</th>
          <th
            onClick={() => handleChangeSort(SortBy.NAME)}
          >Nombre</th>
          <th
            onClick={() => handleChangeSort(SortBy.LAST)}
          >Apellido</th>
          <th
            onClick={() => handleChangeSort(SortBy.COUNTRY)}
          >Pais</th>
          <th>Acciones</th>
        </tr>
      </thead>
      <tbody>
        {
          users.map((user, index) => {
            const backgroundColor = index % 2 === 0 ? '#333' : '#555'
            const color = showColors ? backgroundColor : 'transparent'
            return (
              <tr style={{backgroundColor: color}} key={user.login.uuid}>
                <td>
                  <img src={user.picture.thumbnail} alt={user.name.last + ' ' + user.name.first} />
                </td>
                <td>
                  {user.name.first}
                </td>
                <td>
                  {user.name.last}
                </td>
                <td>
                  {user.location.country}
                </td>
                <td>
                  <button
                    onClick={() => handleDeleteUser(user.login.uuid)}
                  >
                    Borrar
                  </button>
                </td>
              </tr>
            )
          })
        }
      </tbody>
    </table>
  );
}

export default ListOfUsers;
