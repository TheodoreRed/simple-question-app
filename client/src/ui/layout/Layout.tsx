import * as React from "react";
import { Box } from "@mui/material";
import QuestionTree from "../QuestionTree";
import { useFolders } from "./../../hooks/useFolders";

const MIN_WIDTH = 200;
const MAX_WIDTH = 600;

export default function Layout({ children }: { children?: React.ReactNode }) {
  const [sidebarWidth, setSidebarWidth] = React.useState(300);
  const resizing = React.useRef(false);

  const { folders, loading, error } = useFolders(1);

  const onMouseDown = (e: React.MouseEvent) => {
    resizing.current = true;
    e.preventDefault();
  };

  const onMouseMove = React.useCallback((e: MouseEvent) => {
    if (!resizing.current) return;
    const newW = Math.min(Math.max(e.clientX, MIN_WIDTH), MAX_WIDTH);
    setSidebarWidth(newW);
  }, []);

  const onMouseUp = React.useCallback(() => {
    resizing.current = false;
  }, []);

  React.useEffect(() => {
    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseup", onMouseUp);
    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseup", onMouseUp);
    };
  }, [onMouseMove, onMouseUp]);

  return (
    <Box
      sx={{
        display: "flex",
        height: "100vh",
        width: "100vw",
        overflow: "hidden",
      }}
    >
      {/* Sidebar */}
      <Box
        sx={{
          width: sidebarWidth,
          bgcolor: "#1e1e1e",
          borderRight: "1px solid #2a2a2a",
          display: "flex",
          flexDirection: "column",
          position: "relative",
        }}
      >
        <Box sx={{ flex: 1, overflow: "auto" }}>
          {loading ? (
            <div>Loading...</div>
          ) : error ? (
            <div>Error loading folders</div>
          ) : (
            <QuestionTree folders={folders} questions={[]} />
          )}
        </Box>

        {/* Resizer bar */}
        <Box
          onMouseDown={onMouseDown}
          sx={{
            position: "absolute",
            top: 0,
            right: 0,
            width: "5px",
            height: "100%",
            cursor: "col-resize",
            "&:hover": {
              backgroundColor: "rgba(255,255,255,0.1)",
            },
          }}
        />
      </Box>

      {/* Main content */}
      <Box sx={{ flex: 1, bgcolor: "#252526", overflow: "auto" }}>
        {children}
      </Box>
    </Box>
  );
}
