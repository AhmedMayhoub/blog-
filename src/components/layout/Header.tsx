
'use client '

import { cn } from "@/lib/utils";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "../ui/button";
import { useSession } from "@/lib/auth-client";
import AuthUser from "../auth/auth-user";
import ThemeToggle from "../themes/theme-toggle";

function Header() {

    const { data: session, isPending } = useSession()
    const router = useRouter()

    const linkItem = [{ titleName: 'Home', href: '/' }, { titleName: 'Create', href: '/post/create' }]
    return (

        <header className="border-b bg-background z-10 sticky top-0">
            <div className="container mx-auto px-4 flex items-center justify-between h-16 ">

                <div className="flex items-center gap-6">

                    <Link href='/' className="text-xl font-bold">Next Blog</Link>

                    <nav className="hidden md:flex items-center gap-4">
                        {linkItem.map(item => (
                            <Link key={item.href} href={item.href} className={cn('text-sm font-medium transition-colors hover:text-primary')}>
                                {item.titleName}
                            </Link>
                        ))}
                    </nav>
                </div>

                <div className="flex items-center gap-4">

                    {/* placeholder for search component */}
                    <div className="hidden md:block">

                    </div>

                    {/* placeholder for toggle themes  */}
                    <ThemeToggle/>
                    <div className="flex items-center gap-2">

                        {
                            isPending ? null :
                                session?.user ?
                                    <AuthUser user={session?.user} /> :
                                    <Button className="cursor-pointer" onClick={() => router.push('/auth')}>Login</Button>

                        }
                    </div>

                </div>
            </div>

        </header>
    );
}

export default Header;