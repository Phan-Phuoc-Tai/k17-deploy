"use client";

import { loginAction } from "@/actions/auth.action";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/stores/auth.store";

export default function LoginForm() {
  const router = useRouter();
  const { setUser } = useAuthStore();
  return (
    <form
      action={async (formData) => {
        toast.promise(() => loginAction(formData), {
          success: (data) => {
            //Gọi zustand để đồng bộ user lên store ngay lập tức
            setUser?.(data);
            router.push("/");
            return "Login success";
          },
          loading: "Login...",
          error: "Email or password incorrect",
        });
      }}
    >
      <div className="mb-3">
        <label htmlFor="email">Email</label>
        <Input id="email" type="email" name="email" placeholder="Email..." />
      </div>
      <div className="mb-3">
        <label htmlFor="password">Password</label>
        <Input
          id="password"
          type="password"
          name="password"
          placeholder="Password..."
        />
      </div>
      <Button>Login</Button>
    </form>
  );
}

//Flow Auth
// Login Form
// => Server Action
//  => API Back-end -> Token -> Save cookie (http only)
