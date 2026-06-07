import { Card, CardContent, Typography, Divider } from "@mui/material";

import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../../services/api";

function PhotoDetail() {
  const { photoId } = useParams();

  const [photo, setPhoto] = useState(null);

  useEffect(() => {
    fetchPhoto();
  }, [photoId]);

  const fetchPhoto = async () => {
    try {
      const response = await api.get(`/photo/${photoId}`);

      setPhoto(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  if (!photo) return null;

  if (!photo || !photo.user_id) {
    return <Typography>Loading...</Typography>;
  }

  return (
    <>
      <Typography variant="h5">
        {photo.user_id.first_name} {photo.user_id.last_name}
      </Typography>

      <img
        src={`https://8yg4tx-8081.csb.app/images/${photo.file_name}`}
        alt=""
        style={{
          width: "100%",
          maxWidth: 700,
        }}
      />

      <Typography sx={{ mt: 2 }}>
        Posted: {new Date(photo.date_time).toLocaleString()}
      </Typography>

      <Divider sx={{ my: 2 }} />

      <Typography variant="h6">Comments</Typography>

      {photo.comments.map((comment) => (
        <Card key={comment._id} sx={{ mt: 1 }}>
          <CardContent>
            <Typography fontWeight="bold">
              {comment.user_id.first_name} {comment.user_id.last_name}
            </Typography>

            <Typography>{comment.comment}</Typography>
          </CardContent>
        </Card>
      ))}
    </>
  );
}

export default PhotoDetail;
