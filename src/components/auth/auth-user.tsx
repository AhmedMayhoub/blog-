
'use client'
import { User } from "better-auth";
import { Avatar, AvatarFallback } from "../ui/avatar";
import { Button } from "../ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuSeparator, DropdownMenuSubContent, DropdownMenuTrigger } from "../ui/dropdown-menu";
import { DropdownMenuItem } from "@radix-ui/react-dropdown-menu";
import { LogOut, PenSquareIcon, UserIcon } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { signOut } from "@/lib/auth-client";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

interface UserMenuProps {
    user : User
}

const getUserName = (name: string) => {
     
    return name.split(" ").map(n => n[0]).join('').toUpperCase()
 }

function AuthUser({ user }: UserMenuProps) {
    
    const [isLoading, setIsLoading] = useState(false)
    const router = useRouter()
    
    const handleLogout = async () =>{
        
        setIsLoading(true)
        try {
            await signOut({
                fetchOptions : {
                    onSuccess: () => {
                        toast('Logging out Successfully'),
                        router.refresh()
}

                }
                
            })

        } catch (e) {
            console.log(e)
            toast('Logging out , Failed please try again')
        }
        finally {
            setIsLoading(false)
        }
    }
    return <DropdownMenu>
        <DropdownMenuTrigger asChild >
            <Button variant={'ghost'} className="relative h-8 w-8 rounded-full cursor-pointer">
                <Avatar>
                    <AvatarFallback>
                     {getUserName(user?.name) || 'User'}
                    </AvatarFallback>
                </Avatar>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-56">

            <div className="flex items-center justify-start gap2 p-2">
                <div className="flex flex-col space-y-1 leading-none ">
                    <p className="text-bold">{user?.name}</p>
                    <p className="text-sm text-muted-foreground">{user?.email}</p>
                </div>
            </div>
            <DropdownMenuSeparator />
            <DropdownMenuItem asChild>
                <Link href='/profile' className="flex gap-4 items-center py-1">
                    <UserIcon className="w-4 h-4 " />
                    <span>Profile</span>
                </Link>
              
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem asChild>
                <Link href='/post/create' className="flex gap-4 items-center py-1">
                    <PenSquareIcon className="w-4 h-4 " />
                    <span>Create</span>
                </Link>

            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem asChild>
                <Button variant='ghost' onClick={handleLogout} className="flex gap-4 items-center justify-start cursor-pointer py-1 w-full">
                    <LogOut className="w-4 h-4 " />
                    <span>{isLoading ? "Logging out..." : "Log out"}</span>
                </Button>

            </DropdownMenuItem>
        </DropdownMenuContent>
    </DropdownMenu>
}

export default AuthUser;