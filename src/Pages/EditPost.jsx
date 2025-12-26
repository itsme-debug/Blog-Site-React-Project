import { useState,useEffect } from "react";
import { Container, PostCard ,PostForm} from "../components";
import services from "../appwrite/config";
import { useParams,useNavigate } from "react-router-dom";

function EditPost(){

    const [Post,setPost] = useState(null)
    const navigate = useNavigate()
    const {slug} = useParams()

    useEffect(() => {
        if (slug) {
            services.getPost(slug).then((post) => {
                if (post) {
                    setPost(post)
                }
            })
        } else {
            navigate('/')
        }
    },[slug,navigate])

    return Post ? (
        <div>
            <Container >
                <PostForm post={Post} />
            </Container>
        </div>
    ) : null
}

export default EditPost