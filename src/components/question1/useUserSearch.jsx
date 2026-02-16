
import { useState, useEffect } from "react";

const useUserSearch = (users) => {
  const [searchText, setSearchText] = useState("");
  const [filteredUsers, setFilteredUsers] = useState(users);

  useEffect(() => {
    const results = users.filter((user) =>
      user.name.toLowerCase().includes(searchText.toLowerCase())
    );
    
    setFilteredUsers(results);
  }, [searchText, users]);

  return { searchText, setSearchText, filteredUsers };
};

export default useUserSearch;
