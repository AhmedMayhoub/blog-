'use client'

import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import AuthRegister from "./auth-register";
import AuthLoginForm from "./auth-login-form";


function AuthLayout() {

    const [activeTab , setActiveTab] = useState('login')
    return ( 
        <div className="flex items-center justify-center min-h-[80vh]">

            <div className="w-full max-w-md rounded-lg shadow-sm p-6">
                <h1 className="text-2xl font-bold text-center mb-6">Welcome!</h1>
                <Tabs value={activeTab} onValueChange={setActiveTab}>
                    <TabsList className="grid grid-cols-2 w-full mb-4">
                          <TabsTrigger value="login" className="cursor-pointer">Login</TabsTrigger>
                          <TabsTrigger value="register" className="cursor-pointer">Register</TabsTrigger>
                    </TabsList>
                    <TabsContent value="login">
                        <AuthLoginForm/>
                    </TabsContent>
                    <TabsContent value="register">
                        <AuthRegister onSuccess={()=>setActiveTab('login')} />
                    </TabsContent>
                </Tabs>
            </div>
        </div>
     );
}

export default AuthLayout;