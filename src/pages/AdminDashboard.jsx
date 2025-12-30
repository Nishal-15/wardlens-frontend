import { useEffect, useState } from "react";
import {
  Container,
  Grid,
  Typography,
  Select,
  MenuItem
} from "@mui/material";
import api from "../api/axios";
import StatsCard from "../components/StatsCard";
import IssueCard from "../components/IssueCard";
import Navbar from "../components/Navbar";

export default function AdminDashboard() {
  const [issues, setIssues] = useState([]);

  useEffect(() => {
    api.get("/admin/issues").then(res => setIssues(res.data));
  }, []);

  return (
    <>
      <Navbar />
      <Container sx={{ mt: 3 }}>
        <Typography variant="h5" gutterBottom>
          Admin Dashboard
        </Typography>

        <Grid container spacing={2} sx={{ mb: 3 }}>
          <Grid item xs={12} md={4}>
            <StatsCard title="Total Issues" value={issues.length} />
          </Grid>
          <Grid item xs={12} md={4}>
            <StatsCard title="High Priority" value={issues.filter(i => i.priority === "High").length} />
          </Grid>
          <Grid item xs={12} md={4}>
            <StatsCard title="Resolved" value={issues.filter(i => i.status === "Resolved").length} />
          </Grid>
        </Grid>

        <Grid container spacing={2}>
          {issues.map(issue => (
            <Grid item xs={12} md={6} key={issue.id}>
              <IssueCard issue={issue} />
            </Grid>
          ))}
        </Grid>
      </Container>
    </>
  );
}
