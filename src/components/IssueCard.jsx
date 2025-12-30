import {
  Card,
  CardContent,
  CardMedia,
  Typography,
  Box
} from "@mui/material";
import PriorityChip from "./PriorityChip";

export default function IssueCard({ issue }) {
  return (
    <Card>
      {issue.image_url && (
        <CardMedia
          component="img"
          height="180"
          image={issue.image_url}
          alt="Issue"
        />
      )}

      <CardContent>
        <Box display="flex" justifyContent="space-between">
          <Typography variant="h6">{issue.title}</Typography>
          <PriorityChip priority={issue.priority || "Low"} />
        </Box>

        <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
          {issue.description}
        </Typography>

        <Typography variant="caption" color="text.secondary">
          📍 {issue.latitude}, {issue.longitude}
        </Typography>

        <Typography variant="caption" display="block">
          👍 {issue.upvotes || 0} | Status: {issue.status}
        </Typography>
      </CardContent>
    </Card>
  );
}
