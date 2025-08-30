import { Button } from "@/components/ui/button";
import Link from "next/link";


function NotFound() {
    return ( 


        <div className="flex flex-col items-center justify-center min-h-[75vh] text-center px-4">
            <h1 className="text-8xl font-extrabold mb-4">404!</h1>
            <h2 className="text-2xl mb-6 font-semibold">Page Not Found</h2>
            <p className="text-muted-foreground text-sm mb-6">the page you are looking for doesn't exist or has been moved</p>
            <Button asChild>
                <Link href='/'>Back to Home</Link>
            </Button>
        </div>
     );
}

export default NotFound;