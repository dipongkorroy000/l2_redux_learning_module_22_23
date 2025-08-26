import { Button } from "@/components/ui/button";
import type { IUser } from "@/redux/features/user/type";
import { removeUser } from "@/redux/features/user/userSlice";
import { useAppDispatch } from "@/redux/hook";
import { Trash2 } from "lucide-react";

type IProps = {
  user: IUser;
};

const UserCard = ({ user }: IProps) => {
  const dispatch = useAppDispatch();

  return (
    <div className="flex justify-between items-center border p-10 rounded-2xl">
      <h2>{user.name}</h2>
      <Button
        onClick={() => dispatch(removeUser(user.id))}
        variant={"link"}
        className="cursor-pointer p-0 text-red-500"
      >
        <Trash2></Trash2>
      </Button>
    </div>
  );
};

export default UserCard;
