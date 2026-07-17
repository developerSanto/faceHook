import { useEffect } from "react";
import NewPost from "../Components/Posts/NewPost";
import PostList from "../Components/Posts/PostList";
import { actions } from "../actions";
import { useAuth } from "../hooks/useAuth";
import useAxios from "../hooks/useAxios.js";
import { usePost } from "../hooks/usePost";

export default function Home() {
  const { auth } = useAuth();
  const { api } = useAxios();
  const { state, dispatch } = usePost();

  useEffect(() => {
    dispatch({ type: actions.post.DATA_FETCHING });
    const fetchPost = async () => {
      try {
        const response = await api.get(
          `${import.meta.env.VITE_SERVER_BASE_URL}/posts`,
        );

        if (response.status === 200) {
          dispatch({ type: actions.post.DATA_FETCHED, data: response.data });
        }
      } catch (error) {
        dispatch({ type: actions.post.DATA_FETCH_ERROR, error: error.message });
      }
    };
    fetchPost();
  }, []);

  if (state?.loading) {
    return <div>We are Working...</div>;
  }

  if (state?.error) {
    return <div>Error in fetching posts {state?.error.message}</div>;
  }

  return (
    <>
      <NewPost />
      <PostList posts={state?.posts} />
    </>
  );
}
