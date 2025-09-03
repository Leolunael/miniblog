import { useState, useEffect } from 'react'
import { Routes, Route, Outlet, NavLink, Link, useParams, useNavigate, useSearchParams } from 'react-router-dom'
import './App.css'


const App = () => {
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(false);

    useEffect(()=>{
      console.log("Composant monté, début du fetch")

    const fetchPosts =async () =>{
      try{
        setLoading(true)
        const response = await api.get('/posts');

        setPosts(response.data);

        console.log('Posts récupérés:', response.data.length)
      } catch (error) {
        console.log('Erreur lors du fetch:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, [])


  return (
    <div>
      <h2>Posts</h2>
      
      {posts.length > 0 ?
        (<div>
          <p>{posts.length} posts récupérés</p>
          {posts.slice(0,3).map(post => (
            <div key="{post.id}">
              <h4>{post.title}</h4>
              <p>{post.body.substring(0,100)}...</p>
              <small>User ID: {post.userId}</small>
            </div>
          ))}
        </div>
        ) : (
        <p>Chargement des posts...</p>
        )
      }

    </div>
  )  


}

export default App
