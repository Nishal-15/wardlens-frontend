import { useEffect, useState } from "react";
import { Grid, Container, Typography } from "@mui/material";
import api from "../api/axios";
import IssueCard from "../components/IssueCard";
import Navbar from "../components/Navbar";

export default function MyIssues() {
  const [issues, setIssues] = useState([]);

  useEffect(() => {
    api.get("/issues/my").then(res => setIssues(res.data));
  }, []);

  return (
    <>
      <Navbar />
      <Container sx={{ mt: 3 }}>
        <Typography variant="h5" gutterBottom>
          My Reported Issues
        </Typography>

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
