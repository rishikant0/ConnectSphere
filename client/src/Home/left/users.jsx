import React from "react";
import User from "../../Component/User.jsx";
import useGetUsers from "../../hooks/useGetUsers";

const Users = () => {
  const { loading, users } = useGetUsers();

  return (
    <div className="flex-1 overflow-auto">
      {users.map((user) => (
        <User key={user._id} user={user} />
      ))}
      {loading && <span className="loading loading-spinner mx-auto"></span>}
    </div>
  );
};

export default Users;