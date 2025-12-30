import { useState } from "react";
import {
  Container,
  TextField,
  Button,
  Typography,
  Box
} from "@mui/material";
import api from "../api/axios";
import Navbar from "../components/Navbar";
import MapPicker from "../components/MapPicker";

export default function ReportIssue() {
  const [position, setPosition] = useState(null);
  const [form, setForm] = useState({
    title: "",
    description: "",
    image: null
  });

  const submit = async () => {
    if (!position) return alert("Select location on map");

    const data = new FormData();
    data.append("title", form.title);
    data.append("description", form.description);
    data.append("latitude", position.lat);
    data.append("longitude", position.lng);
    data.append("image", form.image);

    await api.post("/issues", data);
    alert("Issue reported successfully");
  };

  return (
    <>
      <Navbar />
      <Container sx={{ mt: 3 }}>
        <Typography variant="h5" gutterBottom>
          Report a Civic Issue
        </Typography>

        <TextField
          label="Title"
          fullWidth
          margin="normal"
          onChange={e => setForm({ ...form, title: e.target.value })}
        />

        <TextField
          label="Description"
          fullWidth
          multiline
          rows={4}
          margin="normal"
          onChange={e => setForm({ ...form, description: e.target.value })}
        />

        <Button component="label" sx={{ mt: 2 }}>
          Upload Image
          <input
            hidden
            type="file"
            onChange={e => setForm({ ...form, image: e.target.files[0] })}
          />
        </Button>

        <Box sx={{ mt: 3 }}>
          <MapPicker position={position} setPosition={setPosition} />
        </Box>

        <Button
          variant="contained"
          sx={{ mt: 3 }}
          onClick={submit}
        >
          Submit Issue
        </Button>
      </Container>
    </>
  );
}
