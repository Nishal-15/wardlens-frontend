import { Box, Button, Card, CardContent, Typography, Grid } from "@mui/material";
import { useNavigate } from "react-router-dom";

export default function SelectRole() {
  const navigate = useNavigate();

  return (
    <Box minHeight="100vh" display="flex" alignItems="center" justifyContent="center">
      <Grid container spacing={4} maxWidth={900}>
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h5">Citizen Reporting</Typography>
              <Typography color="text.secondary" sx={{ mt: 1 }}>
                Report issues, track progress, improve your city.
              </Typography>
              <Button
                fullWidth
                variant="contained"
                sx={{ mt: 3 }}
                onClick={() => navigate("/login/citizen")}
              >
                Continue as Citizen
              </Button>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h5">Government Admin</Typography>
              <Typography color="text.secondary" sx={{ mt: 1 }}>
                Manage issues, assign departments, analyze data.
              </Typography>
              <Button
                fullWidth
                variant="contained"
                color="secondary"
                sx={{ mt: 3 }}
                onClick={() => navigate("/login/admin")}
              >
                Continue as Admin
              </Button>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
}
