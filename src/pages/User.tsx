import { AddUserModal } from "@/components/module/users/AddUserModal";
import UserCard from "@/components/module/users/UserCard";
import { selectUsers } from "@/redux/features/user/userSlice";
import { useAppSelector } from "@/redux/hook";

const User = () => {
  const users = useAppSelector(selectUsers);

  return (
    <div>
      <div className="flex justify-between items-center mt-10 mb-10">
        <h2>Users</h2>
        <AddUserModal></AddUserModal>
      </div>
      <div className="grid grid-cols-3 gap-5">
        {users.map((user) => (
          <UserCard key={user.id} user={user}></UserCard>
        ))}
      </div>
    </div>
  );
};

export default User;