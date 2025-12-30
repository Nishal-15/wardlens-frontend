import { AppBar, Toolbar, Typography, Button, Box } from "@mui/material";
import { Link, useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <AppBar position="static">
      <Toolbar>
        <Typography variant="h6" sx={{ flexGrow: 1 }}>
          WardLens
        </Typography>

        <Box>
          <Button color="inherit" component={Link} to="/feed">
            Feed
          </Button>
          <Button color="inherit" component={Link} to="/report">
            Report
          </Button>
          <Button color="inherit" component={Link} to="/my-issues">
            My Issues
          </Button>
          <Button color="inherit" component={Link} to="/admin">
            Admin
          </Button>
          <Button color="inherit" onClick={logout}>
            Logout
          </Button>
        </Box>
      </Toolbar>
    </AppBar>
  );
}
