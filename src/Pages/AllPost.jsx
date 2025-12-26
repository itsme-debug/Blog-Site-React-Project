import { useState,useEffect } from "react";
import { Container,PostCard } from "../components";
import services from "../appwrite/config";

function AllPost() {
    const [Posts,setPosts] = useState([])
    useEffect(() => {},[])
    services.getPosts([]).then((Posts) => {
        if (Posts) {
            setPosts(Posts.documents)
        }
    })

    return (
        <div className="w-full py-8">
            <Container>
                <div className="flex flex-wrap">
                    {Posts.map((Post) => (
                        <div key={Post.$id} className="p-2 w-1/4">
                            <PostCard  {...Post} />
                        </div>
                    ))}
                </div>
            </Container>
        </div>
    )
}

export default AllPost