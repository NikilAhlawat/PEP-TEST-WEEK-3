
import useUserSearch from "./useUserSearch";
import SearchBar from "./SearchBar";
import users from "../../assets/user";
import UserList from "./UserList";

const List = () => {

  const { searchText, setSearchText, filteredUsers } = useUserSearch(users);

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>User Directory</h1>

      <SearchBar searchText={searchText} setSearchText={setSearchText} />

      <UserCount count={filteredUsers.length} />

      <UserList users={filteredUsers} />
    </div>
  );
}



const UserCount = ({ count }) => {
  return <h3>Total Users: {count}</h3>;
};

export default List;
