import { useEffect, useState } from "react";
import { Grid, Container } from "@mui/material";
import api from "../api/axios";
import IssueCard from "../components/IssueCard";
import Navbar from "../components/Navbar";

export default function Feed() {
  const [issues, setIssues] = useState([]);

  useEffect(() => {
    api.get("/issues").then(res => setIssues(res.data));
  }, []);

  return (
    <>
      <Navbar />
      <Container sx={{ mt: 3 }}>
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
