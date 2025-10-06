import * as React from "react";
import { Tree, NodeApi } from "react-arborist";
import {
  IconButton,
  ListItemButton,
  ListItemIcon,
  ListItemText,
} from "@mui/material";
import FolderIcon from "@mui/icons-material/Folder";
import QuizIcon from "@mui/icons-material/Quiz";
import ShortTextIcon from "@mui/icons-material/ShortText";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import type { Folder } from "@shared/dist/folders";
import type { Question } from "@shared/dist/question";
import AutoSizer from "react-virtualized-auto-sizer";
import AddIcon from "@mui/icons-material/Add";
import { createFolder } from "../services/folder/folderOperations.client";

// ----------------------
// Hardcoded demo data
// ----------------------
// const folders: Folder[] = [
//   {
//     id: 1,
//     owner_user_id: 1,
//     name: "Math",
//     parent_id: null,
//     created_at: "",
//     updated_at: "",
//   },
//   {
//     id: 2,
//     owner_user_id: 1,
//     name: "Science",
//     parent_id: null,
//     created_at: "",
//     updated_at: "",
//   },
//   {
//     id: 3,
//     owner_user_id: 1,
//     name: "Algebra",
//     parent_id: 1,
//     created_at: "",
//     updated_at: "",
//   },
// ];

// const questions: Question[] = [
//   {
//     id: 1,
//     owner_user_id: 1,
//     folder_id: 1,
//     kind: "multiple_choice",
//     text: "What is 2+2?",
//     expected_answer: "4",
//     explanation: null,
//     created_at: "",
//     updated_at: "",
//   },
//   {
//     id: 2,
//     owner_user_id: 1,
//     folder_id: 3,
//     kind: "short_answer",
//     text: "Solve x+3=5",
//     expected_answer: "2",
//     explanation: null,
//     created_at: "",
//     updated_at: "",
//   },
//   {
//     id: 3,
//     owner_user_id: 1,
//     folder_id: 2,
//     kind: "multiple_choice",
//     text: "What planet is closest to the sun?",
//     expected_answer: "Mercury",
//     explanation: null,
//     created_at: "",
//     updated_at: "",
//   },
// ];

// ----------------------
// Tree node type
// ----------------------
type NodeData =
  | { type: "folder"; folder: Folder }
  | { type: "question"; question: Question };

type TreeNode = {
  id: string;
  name: string;
  children?: TreeNode[];
  data: NodeData;
};

// ----------------------
// Build tree
// ----------------------
function buildTree(folders: Folder[], questions: Question[]): TreeNode[] {
  const byParent = new Map<number | null, Folder[]>();
  folders.forEach((f) => {
    if (!byParent.has(f.parent_id)) byParent.set(f.parent_id, []);
    byParent.get(f.parent_id)!.push(f);
  });

  const byFolder = new Map<number, Question[]>();
  questions.forEach((q) => {
    if (!byFolder.has(q.folder_id)) byFolder.set(q.folder_id, []);
    byFolder.get(q.folder_id)!.push(q);
  });

  function makeFolderNode(f: Folder): TreeNode {
    const children: TreeNode[] = [];
    (byParent.get(f.id) ?? []).forEach((sf) =>
      children.push(makeFolderNode(sf))
    );
    (byFolder.get(f.id) ?? []).forEach((q) =>
      children.push({
        id: "q" + q.id,
        name: q.text,
        data: { type: "question", question: q },
      })
    );
    return {
      id: "f" + f.id,
      name: f.name,
      children,
      data: { type: "folder", folder: f },
    };
  }

  return (byParent.get(null) ?? []).map(makeFolderNode);
}

// const data = buildTree(folders, questions);

// ----------------------
// Row Renderer (VS Code style)
// ----------------------
function Row({
  node,
  style,
}: {
  node: NodeApi<TreeNode>;
  style: React.CSSProperties;
}) {
  const d = node.data.data; // <- your original structure, unchanged

  // VS Code-like colors (dark theme); tweak if you use light theme
  const bgHover = "rgba(255,255,255,0.06)"; // list.hoverBackground
  const bgSelect = "rgba(9,71,113,0.6)"; // selection background (vscode dark-ish)
  const textColor = "rgba(255,255,255,0.87)";

  const isFolder = d.type === "folder";
  const isOpen = node.isOpen;

  return (
    <ListItemButton
      dense
      style={{ ...style, width: "100%" }}
      onMouseDown={(e) => {
        if (e.button !== 0) return; // left-click only
        if (isFolder) {
          e.preventDefault(); // prevent ensuing click from doing anything else
          node.toggle();
        }
      }}
      // Keep single-click for questions
      onClick={() => {
        if (!isFolder) alert("Open question: " + d.question.text);
      }}
      sx={{
        position: "relative",
        width: "100%",
        // VS Code compact row
        minHeight: 32,
        height: 32,
        py: 0,
        pl: 1,
        pr: 0.5,
        borderRadius: 0,
        gap: 0.5,
        color: textColor,
        "&:hover": { backgroundColor: bgHover },
        backgroundColor: node.isSelected ? bgSelect : "transparent",
        // Make the row feel full-width and flush
        ".MuiListItemIcon-root": { minWidth: 18, mr: 0.5 },
        fontSize: 15,
        "&:focus, &.Mui-focusVisible": {
          outline: "none",
          boxShadow: "none",
        },
        "&:focus-visible": { outline: "none" }, // <- important: focus-visible not just focus
        "&:focus": { outline: "none" },
        "& .MuiTouchRipple-root": { display: "none" }, // disable ripple effect
      }}
    >
      {/* VS Code-style disclosure arrow */}
      <span
        role="button"
        aria-label={isOpen ? "Collapse" : "Expand"}
        onMouseDown={(e) => e.stopPropagation()}
        onClick={(e) => {
          e.stopPropagation();
          if (isFolder) node.toggle();
        }}
        style={{
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          width: 18,
          height: 18,
          opacity: isFolder ? 0.9 : 0, // show arrow for folders only (hidden for leaves)
          marginRight: 4,
        }}
      >
        {isFolder ? (
          isOpen ? (
            <ExpandMoreIcon sx={{ fontSize: 16 }} />
          ) : (
            <ChevronRightIcon sx={{ fontSize: 16 }} />
          )
        ) : null}
      </span>

      {/* Item icon (folder / question kind) */}
      <ListItemIcon sx={{ minWidth: 16 }}>
        {isFolder ? (
          <FolderIcon sx={{ fontSize: 16, opacity: 0.95 }} />
        ) : d.question.kind === "multiple_choice" ? (
          <QuizIcon sx={{ fontSize: 16, opacity: 0.95 }} />
        ) : (
          <ShortTextIcon sx={{ fontSize: 16, opacity: 0.95 }} />
        )}
      </ListItemIcon>

      {/* Label */}
      <ListItemText
        primary={node.data.name}
        slotProps={{
          primary: {
            noWrap: true,
            fontSize: 15,
            lineHeight: "32px",
          },
        }}
        sx={{ m: 0 }}
      />
      {isFolder && (
        <IconButton
          size="small"
          sx={{
            position: "absolute",
            right: 4,
            opacity: 0,
            transition: "opacity 0.2s",
            "&:hover": { opacity: 1 },
            ".MuiListItemButton-root:hover &": { opacity: 1 },
          }}
          onClick={async (e) => {
            e.stopPropagation();
            const name = window.prompt("Enter subfolder name:");
            if (!name) return;

            try {
              const newFolder = await createFolder({
                userId: 1, // hardcoded for now
                name,
                parentId: d.folder.id,
              });
              console.log("Created folder:", newFolder);
              // TODO: refresh state here (refetch or push to local state)
            } catch (err) {
              console.error("Error creating folder", err);
              alert("Failed to create folder");
            }
          }}
        >
          <AddIcon fontSize="inherit" />
        </IconButton>
      )}
    </ListItemButton>
  );
}

interface Props {
  folders: Folder[];
  questions: Question[];
}

export default function QuestionTree({ folders = [], questions = [] }: Props) {
  const data = buildTree(folders, questions);
  return (
    <div
      style={{
        // VS Code explorer container look (dark)
        background: "#1e1e1e",
        borderRight: "1px solid #2a2a2a",
        width: "100%", // <-- take 100% of parent width
        height: "100%",
        overflow: "hidden",
        fontFamily:
          '-apple-system, BlinkMacSystemFont, "Segoe WPC", "Segoe UI", Helvetica, Arial, "Apple Color Emoji", "Segoe UI Emoji", sans-serif',
      }}
    >
      <AutoSizer>
        {({ width, height }) => (
          <Tree<TreeNode>
            data={data}
            openByDefault={false}
            rowHeight={32}
            height={height}
            width={width} // <- fills full parent width dynamically
            indent={18}
            padding={3}
            selectionFollowsFocus
          >
            {Row}
          </Tree>
        )}
      </AutoSizer>
    </div>
  );
}
