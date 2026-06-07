import { List, ListItemButton, ListItemText, Typography } from "@mui/material";

import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import api from "../../services/api";

function UserComments() {
  const { userId } = useParams();

  const [comments, setComments] = useState([]);

  useEffect(() => {
    fetchComments();
  }, [userId]);

  const fetchComments = async () => {
    try {
      const response = await api.get(`/user/${userId}/comments`);

      setComments(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <>
      <Typography variant="h5">User Comments</Typography>

      <List>
        {comments.map((item) => (
          <ListItemButton
            key={item.commentId}
            component={Link}
            to={`/photo/${item.photo._id}`}
          >
            <ListItemText
              primary={item.comment}
              secondary={item.photo.file_name}
            />
          </ListItemButton>
        ))}
      </List>
    </>
  );
}

export default UserComments;
