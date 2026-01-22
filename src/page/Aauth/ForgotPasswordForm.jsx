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
import React from "react";
import { useForm } from "react-hook-form";

const ForgotPasswordForm = () => {
  const form = useForm({
    resolver: "",
    defaultValues: {
      email: "",
    },
  });

  const onSubmit = (data) => {
    console.log(data);
  };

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
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

           <Button className="w-full py-5 bg-gray-400 text-black font-semibold cursor-pointer hover:text-gray-600"
           type="submit" 
           >
             Submit
           </Button>
        </form>
      </Form>
    </div>
  );
};

export default ForgotPasswordForm;

