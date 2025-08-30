'use client'

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import z from "zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "../ui/form";
import { Input } from "../ui/input";
import { useState } from "react";
import { Button } from "../ui/button";
import { signUp } from "@/lib/auth-client";
import { toast } from "sonner";


const registerSchema = z.object({
    name: z.string().min(3, 'Name must be at least 3 characters long!'),
    email: z.string().email('Invalid email address!'),
    password :z.string().min(6 , 'Password mut be at least 6 characters long!'),
    confirmPassword :z.string().min(6 , 'Password mut be at least 6 characters long!')

}).refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match!",
    path: ["confirmPassword"],
}) 

type registerSchemaValue = z.infer<typeof registerSchema>

interface RegisterFormProps {
    onSuccess? :()=>void
}


function AuthRegister({onSuccess}: RegisterFormProps ) {
    const [isLoading, setIsLoading] = useState(false)


    const form = useForm<registerSchemaValue>({
        resolver :zodResolver(registerSchema),
        defaultValues: {
            name: " ",
            email: "",
            password : "",
            confirmPassword : ""
        }
    })

    const onRegisterSubmit = async (values : registerSchemaValue) => {
        setIsLoading(true)
        try {

            const { error } = await signUp.email({
                name: values.name,
                email: values.email,
                password : values.password
            })

            if (error) {
                toast('failed to create an account , please try again')
                return 
            }
            toast(' your account has been created successfully')

            if (onSuccess) {
                onSuccess()
            }

        } catch (error) {
            console.log(error)
        }
        finally {
            setIsLoading(false)
        }
   }
    return (
        <Form {...form}>
            <form onSubmit={form.handleSubmit(onRegisterSubmit)}  className="space-y-4">
                <FormField
                 
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Name</FormLabel>
                            <FormControl>
                                <Input placeholder="Enter Your Name" {...field} /> 
                            </FormControl>
                            <FormMessage/>
                            
                           
                        </FormItem>
                    )}
                />
                    
          
                <FormField
                 
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Email</FormLabel>
                            <FormControl>
                                <Input placeholder="Enter Your Email" {...field} />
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
                            <FormLabel>Password</FormLabel>
                            <FormControl>
                                   <Input type='password' placeholder="Enter Your Password" {...field} />
                            </FormControl>
                            <FormMessage />

                         
                        </FormItem>
                    )}
                />
                    
            
                <FormField
                 
                    control={form.control}
                    name="confirmPassword"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Confirm Password</FormLabel>
                            <FormControl>
                                <Input type='password' placeholder="Confirm Password" {...field} />
                            </FormControl>
                            <FormMessage />

                            
                        </FormItem>
                    )}
                />
                    
                <Button  type="submit" disabled={isLoading} className="w-full cursor-pointer ">
                    {isLoading ? "Registering..." : " Register"}
              </Button>
            </form> 
        </Form>
    );
}

export default AuthRegister;