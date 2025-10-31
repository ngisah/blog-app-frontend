import React, { useState, useEffect, useContext } from 'react'
import Delete from '../img/delete.png'
import Edit from '../img/edit.svg'
import {Link, useLocation, useNavigate} from 'react-router-dom'
import Menu from '../components/Menu'
import { AuthContext } from "../context/authContext";
import axios from 'axios';
import moment from 'moment';
import DOMPurify from 'dompurify';

const Single = () => {
  const [post, setPost] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState("");

  const location = useLocation();
  const navigate = useNavigate();

  const postId = location.pathname.split("/")[2];
  const { currentUser } = useContext(AuthContext);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await axios.get(`/posts/${postId}`);
        setPost(res.data);
        // Fetch comments (if backend supports it, otherwise use mock data)
        try {
          const commentsRes = await axios.get(`/comments/${postId}`);
          setComments(commentsRes.data);
        } catch (err) {
          // Comments endpoint might not exist yet
          console.log("Comments not available");
          setComments([]);
        }
      } catch (err) {
        console.log(err);
        setError("Failed to load post. Please try again later.");
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [postId]);

  const handleDelete = async ()=>{
    if (window.confirm("Are you sure you want to delete this post? This action cannot be undone.")) {
      try {
        await axios.delete(`/posts/${postId}`);
        navigate("/")
      } catch (err) {
        console.log(err);
        alert("Failed to delete post. Please try again.");
      }
    }
  }

  const handleCommentSubmit = async (e) => {
    e.preventDefault();
    if (!newComment.trim() || !currentUser) return;

    try {
      const res = await axios.post(`/comments/${postId}`, {
        content: newComment,
        userId: currentUser.id,
        username: currentUser.username
      });
      // Add the new comment to the list
      setComments([...comments, res.data]);
      setNewComment("");
    } catch (err) {
      console.log("Comment submission failed:", err);
      // Add comment locally if backend doesn't support it
      const localComment = {
        id: Date.now(),
        content: newComment,
        username: currentUser.username,
        date: new Date().toISOString()
      };
      setComments([...comments, localComment]);
      setNewComment("");
    }
  };

  if (loading) {
    return (
      <div className='single'>
        <div className='loading'>Loading post...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className='single'>
        <div className='error'>{error}</div>
      </div>
    );
  }

  return (
    <div className='single'>
      <div className='content'>
        <img src={`../upload/${post?.img}`}  alt="" />
        <div className="user-info">
        {post.userImg && <img
            src={post.userImg}
            alt=""
          />}
        <div className="info">
          <span>{post.username}</span>
          <p>Posted {moment(post.date).fromNow()}</p>
        </div>
        {currentUser.username === post.username && (
            <div className="edit">
              <Link to={`/write?edit=2`} state={post}>
                <img src={Edit} alt="" />
              </Link>
              <img onClick={handleDelete} src={Delete} alt="" />
            </div>
          )}
        
        
        
        </div>
        <h1>{post.title}</h1>
        <p dangerouslySetInnerHTML={{
            __html: DOMPurify.sanitize(post.desc),
          }}></p>

        {/* Comments Section */}
        <div className="comments-section">
          <h2>Comments ({comments.length})</h2>

          {currentUser ? (
            <form onSubmit={handleCommentSubmit} className="comment-form">
              <textarea
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                placeholder="Write a comment..."
                rows="3"
                required
              />
              <button type="submit">Post Comment</button>
            </form>
          ) : (
            <p className="login-prompt">
              <Link to="/login">Login</Link> to comment
            </p>
          )}

          <div className="comments-list">
            {comments.map((comment) => (
              <div key={comment.id} className="comment">
                <div className="comment-header">
                  <strong>{comment.username}</strong>
                  <span className="comment-date">
                    {moment(comment.date).fromNow()}
                  </span>
                </div>
                <p className="comment-content">{comment.content}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
      <Menu cat={post.cat}/>

    </div>
  )
}

export default Single