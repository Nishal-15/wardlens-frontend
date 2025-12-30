import { Chip } from "@mui/material";

export default function PriorityChip({ priority }) {
  const color = priority === "High" ? "error" :
                priority === "Medium" ? "warning" : "success";

  return <Chip label={priority} color={color} size="small" />;
}
