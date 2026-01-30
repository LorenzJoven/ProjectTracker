import { signOut } from "firebase/auth";
import { auth } from "../lib/firebase";

export default function UserBar({ user }) {
  if (!user) return null;

  return (
    <div className="flex items-center justify-between text-sm">
      <span className="text-slate-600 dark:text-slate-300 truncate">
        {user.email}
      </span>

      <button
        onClick={() => signOut(auth)}
        className="text-red-500 hover:underline font-medium"
      >
        Logout
      </button>
    </div>
  );
}
