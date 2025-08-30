import { Button } from "@/components/ui/button";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { auth } from "@/lib/auth";
import { CirclePercent } from "lucide-react";
import { headers } from "next/headers";
import Link from "next/link";
import { redirect } from "next/navigation";


async function ProfilePage() {

    const session = await auth.api.getSession({
        headers: await headers()
    })

    if (!session || !session.user) {
        redirect('/')
    }
    return (
        <main className="py-10">
            <div className=" max-w-4xl mx-auto">
                <div className="flex items-center justify-between mb-8">
                    <h1 className="text-2xl font-semibold text-gray-400">Your Profile Information</h1>
                    <Button variant={'default'} size={'sm'}>
                        <Link href={'post/create'} className="flex items-center gap-2">
                            <CirclePercent className="h-4 w-4" />
                            Create Post
                        </Link>
                    </Button>
                </div>
                <Card>
                    <CardHeader>
                        <CardTitle>Name : {session?.user.name}</CardTitle>
                        <CardDescription>Email :  {session?.user.email}</CardDescription>
                    </CardHeader>
                </Card>
            </div>

        </main>
    );
}

export default ProfilePage;