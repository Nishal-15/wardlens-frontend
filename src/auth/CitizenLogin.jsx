import { Box, Button, TextField, Typography, Card, CardContent } from "@mui/material";
import { GoogleLogin } from "@react-oauth/google";
import api from "../api/axios";

export default function CitizenLogin() {

  const handleGoogle = async (res) => {
    const r = await api.post("/auth/google", { token: res.credential });
    localStorage.setItem("token", r.data.access_token);
    window.location.href = "/";
  };

  return (
    <Box minHeight="100vh" display="flex" alignItems="center" justifyContent="center">
      <Card sx={{ width: 400 }}>
        <CardContent>
          <Typography variant="h5" gutterBottom>Welcome Back</Typography>

          <form
            onSubmit={async e => {
              e.preventDefault();
              const data = new FormData(e.target);
              const r = await api.post("/auth/login", Object.fromEntries(data));
              localStorage.setItem("token", r.data.access_token);
              window.location.href = "/";
            }}
          >
            <TextField name="email" label="Email" fullWidth margin="normal" />
            <TextField name="password" label="Password" type="password" fullWidth margin="normal" />
            <Button fullWidth variant="contained" sx={{ mt: 2 }} type="submit">
              Sign In
            </Button>
          </form>

          <Typography align="center" sx={{ my: 2 }}>OR</Typography>

          <GoogleLogin onSuccess={handleGoogle} onError={() => alert("Google Login Failed")} />
        </CardContent>
      </Card>
    </Box>
  );
}
