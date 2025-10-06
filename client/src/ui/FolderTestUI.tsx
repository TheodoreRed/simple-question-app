import { useState } from "react";
import {
  Container,
  TextField,
  Button,
  Typography,
  Box,
  List,
  ListItem,
  ListItemText,
} from "@mui/material";

// your backend base URL
const API_BASE = "http://localhost:3000/api/v1";

export default function FolderTestUI() {
  const [name, setName] = useState("");
  const [folders, setFolders] = useState<{ id: number; name: string }[]>([]);
  const [loading, setLoading] = useState(false);

  const hardcodedUserId = 1;

  const createFolder = async () => {
    if (!name) return;
    try {
      const res = await fetch(`${API_BASE}/folders`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId: hardcodedUserId, name }),
      });
      if (!res.ok) throw new Error("Failed to create folder");
      setName("");
      fetchFolders();
    } catch (err) {
      console.error(err);
    }
  };

  const fetchFolders = async () => {
    setLoading(true);
    try {
      const res = await fetch(`${API_BASE}/folders?userId=${hardcodedUserId}`);
      if (!res.ok) throw new Error("Failed to fetch folders");
      const data = await res.json();
      setFolders(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container maxWidth="sm" sx={{ mt: 4 }}>
      <Typography variant="h5" gutterBottom>
        Folder Test UI
      </Typography>
      <Box display="flex" gap={2} mb={2}>
        <TextField
          label="Folder name"
          variant="outlined"
          value={name}
          onChange={(e) => setName(e.target.value)}
          fullWidth
        />
        <Button variant="contained" onClick={createFolder}>
          Create
        </Button>
      </Box>
      <Button variant="outlined" onClick={fetchFolders} sx={{ mb: 2 }}>
        {loading ? "Loading..." : "Fetch Folders"}
      </Button>
      <List>
        {folders.map((f) => (
          <ListItem key={f.id} divider>
            <ListItemText primary={f.name} secondary={`id: ${f.id}`} />
          </ListItem>
        ))}
      </List>
    </Container>
  );
}
