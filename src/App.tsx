import { useState, useMemo, useCallback } from "react";
import {
  Box,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Snackbar,
  Alert,
} from "@mui/material";
import DayTabs from "./components/DayTabs";
import EventTimeTable from "./components/EventTimeTable";
import EventForm from "./components/EventForm";
import { venues } from "./data";
import "./App.css";
import type { Event } from "./types";
import { EventsProvider, useEvents } from "./context/EventContext";
import TopBar from "./components/TopBar";
import { checkEventOverlap } from "./utils/events";

function AppInner() {
  const [selectedDay, setSelectedDay] = useState(0);
  const [openCreate, setOpenCreate] = useState(false);
  const { events, addEvent, clearAll } = useEvents();

  const filteredEvents = useMemo(
    () => events.filter((event: Event) => event.day === selectedDay),
    [events, selectedDay]
  );

  const containerStyles = useMemo(
    () => ({
      width: "100%",
      minHeight: "100vh",
      display: "flex",
      flexDirection: "column" as const,
      alignItems: "center",
    }),
    []
  );

  const contentStyles = useMemo(
    () => ({
      flex: 1,
      width: "100%",
      overflow: "auto" as const,
    }),
    []
  );

  const handleOpenCreate = useCallback(() => {
    setOpenCreate(true);
  }, []);

  const handleCloseCreate = useCallback(() => {
    setOpenCreate(false);
  }, []);

  const handleClearAll = useCallback(() => {
    clearAll();
  }, [clearAll]);

  const [toast, setToast] = useState<{
    open: boolean;
    message: string;
    severity: "error" | "success" | "info" | "warning";
  }>({
    open: false,
    message: "",
    severity: "info",
  });

  const handleToastClose = useCallback(
    () => setToast((s) => ({ ...s, open: false })),
    []
  );

  const handleCreateAdd = useCallback(
    (event: Event) => {
      if (checkEventOverlap(event, events)) {
        setToast({
          open: true,
          message:
            "This event overlaps an existing event in the same venue and day. Choose a different time or venue.",
          severity: "error",
        });
        return;
      }

      addEvent(event);
      setOpenCreate(false);
      setToast({ open: true, message: "Event created", severity: "success" });
    },
    [events, addEvent]
  );

  return (
    <Box className="app" sx={containerStyles}>
      <TopBar onClearAll={handleClearAll} onCreate={handleOpenCreate} />

      <Box sx={{ width: "100%" }}>
        <DayTabs selectedDay={selectedDay} setSelectedDay={setSelectedDay} />
      </Box>

      <Dialog
        open={openCreate}
        onClose={handleCloseCreate}
        maxWidth="md"
        fullWidth
      >
        <DialogTitle>Create Event</DialogTitle>
        <DialogContent>
          <EventForm
            venues={venues}
            onAdd={handleCreateAdd}
            initialDay={selectedDay}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseCreate}>Cancel</Button>
        </DialogActions>
      </Dialog>

      <Box sx={contentStyles}>
        <EventTimeTable venues={venues} events={filteredEvents} />
      </Box>
      <Snackbar
        open={toast.open}
        autoHideDuration={4000}
        onClose={handleToastClose}
        anchorOrigin={{ vertical: "top", horizontal: "center" }}
      >
        <Alert
          onClose={handleToastClose}
          severity={toast.severity}
          sx={{ width: "100%" }}
        >
          {toast.message}
        </Alert>
      </Snackbar>
    </Box>
  );
}

export default function App() {
  return (
    <EventsProvider>
      <AppInner />
    </EventsProvider>
  );
}
