import React from "react";
import { Box, Button } from "@mui/material";

interface TopBarProps {
  onClearAll: () => void;
  onCreate: () => void;
}

const TopBar: React.FC<TopBarProps> = ({ onClearAll, onCreate }) => {
  return (
    <Box
      sx={{
        width: "100%",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        px: 2,
        py: 1,
      }}
    >
      <Button
        variant="outlined"
        color="error"
        size="small"
        onClick={onClearAll}
      >
        Clear All
      </Button>

      <Button variant="contained" color="primary" onClick={onCreate}>
        Create Event
      </Button>
    </Box>
  );
};

export default TopBar;
