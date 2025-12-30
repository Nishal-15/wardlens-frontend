import { Box, Button, TextField, Typography, Card, CardContent } from "@mui/material";
import api from "../api/axios";

export default function AdminLogin() {
  return (
    <Box minHeight="100vh" display="flex" alignItems="center" justifyContent="center">
      <Card sx={{ width: 400 }}>
        <CardContent>
          <Typography variant="h5" gutterBottom>Admin Login</Typography>

          <form
            onSubmit={async e => {
              e.preventDefault();
              const data = new FormData(e.target);
              const r = await api.post("/auth/admin/login", Object.fromEntries(data));
              localStorage.setItem("token", r.data.access_token);
              window.location.href = "/admin";
            }}
          >
            <TextField name="email" label="Official Email" fullWidth margin="normal" />
            <TextField name="password" label="Password" type="password" fullWidth margin="normal" />
            <Button fullWidth variant="contained" color="secondary" sx={{ mt: 2 }} type="submit">
              Secure Login
            </Button>
          </form>
        </CardContent>
      </Card>
    </Box>
  );
}
