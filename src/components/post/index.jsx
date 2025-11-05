import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { Link } from 'react-router-dom'

async function getPost(id) {
    const response = await fetch(`http://localhost:3000/json/posts${id}.json`)
    return await response.json()
}

const PostsDetails = () => {
    const [post, setPost] = useState([])

    const { id } = useParams()


    useEffect(() => {
        async function fetchData() {
            const post = await getPost(id)
            setPost(post.data)
        }

        fetchData()
    }, [id])

    return (
        <section>
            <Link to={'/'}>Volar para os posts</Link>
            <div>
                    <img src={post.image} alt="" />
                    <h2>{post.title}</h2>
                    <p>{post.text}</p>
            </div>
        </section>
    )
}

export { PostsDetails }