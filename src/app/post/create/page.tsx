import CreatePost from "@/components/post/create-post";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";


function CreatePostPage() {
    return (
        <main className="py-10">
            <div className="max-w-4xl mx-auto">
                <Card >
                    <CardHeader >
                        <CardTitle className="text-3xl text-center font-bold">Create a Post</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <CreatePost/>
                    </CardContent>
                </Card>
            </div>

        </main>

    );
}

export default CreatePostPage;