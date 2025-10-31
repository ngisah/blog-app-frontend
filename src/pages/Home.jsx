import React, { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import axios from 'axios'
const Home = () => {

  const [posts, setPosts] = useState([])
  const [filteredPosts, setFilteredPosts] = useState([])
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");

  const cat = useLocation().search;

  useEffect(() =>{
    const fetchData = async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await axios.get(`/posts${cat}`);
        setPosts(res.data);
        setFilteredPosts(res.data);
      } catch (err) {
        console.log(err);
        setError("Failed to load posts. Please try again later.");
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  },
  [cat]

  )

  // Filter posts based on search query
  useEffect(() => {
    if (!searchQuery.trim()) {
      setFilteredPosts(posts);
    } else {
      const filtered = posts.filter(post => {
        const title = post.title?.toLowerCase() || "";
        const desc = getText(post.desc || "").toLowerCase();
        const query = searchQuery.toLowerCase();
        return title.includes(query) || desc.includes(query);
      });
      setFilteredPosts(filtered);
    }
  }, [searchQuery, posts]);

  const getText = (html) =>{
    const doc = new DOMParser().parseFromString(html, "text/html")
    return doc.body.textContent
  }
//   const posts = [
//     {
//       "id": "1",
//       "title": "lorem Ipsum",
//       "desc": "This is sample data #1",
//       "img": "https://images.unsplash.com/photo-1661956601030-fdfb9c7e9e2f?ixlib=rb-4.0.3&ixid=MnwxMjA3fDF8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1342&q=80"
//   },
//   {
//     "id": "2",
//     "title": "lorem Ipsum",
//     "desc": "This is sample data #1",
//     "img": "https://images.unsplash.com/photo-1661956601030-fdfb9c7e9e2f?ixlib=rb-4.0.3&ixid=MnwxMjA3fDF8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1342&q=80"
// },
// {
//   "id": "3",
//   "title": "lorem Ipsum",
//   "desc": "This is sample data #1",
//   "img": "https://images.unsplash.com/photo-1661956601030-fdfb9c7e9e2f?ixlib=rb-4.0.3&ixid=MnwxMjA3fDF8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1342&q=80"
// },
// {
//   "id": "4",
//   "title": "lorem Ipsum",
//   "desc": "This is sample data #1",
//   "img": "https://images.unsplash.com/photo-1661956601030-fdfb9c7e9e2f?ixlib=rb-4.0.3&ixid=MnwxMjA3fDF8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1342&q=80"
// },
// {
//   "id": "5",
//   "title": "lorem Ipsum",
//   "desc": "This is sample data #1",
//   "img": "https://images.unsplash.com/photo-1661956601030-fdfb9c7e9e2f?ixlib=rb-4.0.3&ixid=MnwxMjA3fDF8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1342&q=80"
// },

//   ];


  if (loading) {
    return (
      <div className='home'>
        <div className='loading'>Loading posts...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className='home'>
        <div className='error'>{error}</div>
      </div>
    );
  }

  return (
    <div className='home'>
      {/* Search Bar */}
      <div className='search-bar'>
        <input
          type='text'
          placeholder='Search posts...'
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className='search-input'
        />
      </div>

      <div className='posts'>
        {filteredPosts.length === 0 ? (
          <div className='no-posts'>
            <h2>{searchQuery ? 'No posts match your search' : 'No posts found'}</h2>
            <p>{searchQuery ? 'Try a different search term' : 'Check back later for new content!'}</p>
          </div>
        ) : (
          filteredPosts.map(post=>(
            <div className="post" key={post.id}>
              <div className="img">
                <img src={`../upload/${post.img}`} alt="" />
              </div>
              <div className="content">
                <Link className='link' to={`/post/${post.id}`}>
                  <h1>{post.title}</h1>
                  <p>{getText (post.desc)}</p>
                  <button>Read more</button>
                </Link>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}

export default Home