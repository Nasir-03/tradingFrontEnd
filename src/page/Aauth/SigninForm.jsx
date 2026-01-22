import { Button } from "@/components/ui/button";
import { DialogClose } from "@/components/ui/dialog";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { login } from "@/state/Authh/Action";
import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

const SigninForm = () => {
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const auth = useSelector((state) => state.auth);

  useEffect(() => {
    if (auth.jwt) {
      navigate("/");
    }
  }, [auth.jwt]);

  const form = useForm({
    resolver: "",
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit = (data) => {
    dispatch(login(data,setLoading));
  };

  // const onSubmit = (data) => {
  //   dispatch(login({ data, navigate }));
  //   console.log(data);
  // };

  return (
    <div className="px-10 py-2">
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormControl>
                  <Input
                    placeholder="nasir@gmail.com"
                    {...field}
                    className="border w-full border-gray-700 p-5"
                    // name="ifsc"
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="password"
            render={({ field }) => (
              <FormItem>
                <FormControl>
                  <Input
                  type="password"
                    placeholder="your password"
                    {...field}
                    className="border w-full border-gray-700 p-5"
                    // name="accountNumber"
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          {/* <Button
            className={`${loading ? "cursor-not-allowed opacity-0" : "cursor-pointer"} w-full py-5 bg-gray-400 text-black font-semibold cursor-pointer hover:text-gray-600`}
            type="submit"
            disabled={loading}
          >
            Submit
          </Button> */}

          <Button
            className={`w-full py-5 bg-gray-400 text-black font-semibold hover:text-gray-600 ${
              loading ? "cursor-not-allowed opacity-60" : "cursor-pointer"
            }`}
            type="submit"
            disabled={loading}
          >
            {loading ? "Signing in..." : "Submit"}
          </Button>
        </form>
      </Form>
    </div>
  );
};

export default SigninForm;
