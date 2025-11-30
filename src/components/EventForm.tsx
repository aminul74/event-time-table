import React, { useMemo, useState, useCallback } from "react";
import {
  Box,
  Button,
  MenuItem,
  Select,
  TextField,
  InputLabel,
  FormControl,
} from "@mui/material";
import type { Venue } from "../types";

interface EventFormProps {
  venues: Venue[];
  onAdd: (event: {
    day: number;
    venue: number;
    start: number;
    duration: number;
    title: string;
    color: string;
  }) => void;
  initialDay?: number;
}

const SLOT_MINUTES = 15;
const SLOTS_PER_HOUR = 60 / SLOT_MINUTES;
const START_HOUR = 9;
const END_HOUR = 18;
const DEFAULT_TITLE = "New Event";
const DEFAULT_COLOR = "#ffd9a0";
const DAYS = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];
const DURATIONS = [
  { label: "15 min", value: 1 },
  { label: "30 min", value: 2 },
  { label: "45 min", value: 3 },
  { label: "1 hour", value: 4 },
  { label: "1h 30min", value: 6 },
  { label: "2 hours", value: 8 },
];

const EventForm: React.FC<EventFormProps> = ({ venues, onAdd, initialDay }) => {
  const [day, setDay] = useState(initialDay ?? 0);
  const [venue, setVenue] = useState(0);
  const [startSlot, setStartSlot] = useState(0);
  const [durationSlots, setDurationSlots] = useState(4);
  const [title, setTitle] = useState(DEFAULT_TITLE);
  const [color, setColor] = useState(DEFAULT_COLOR);

  const timeSlots = useMemo(() => {
    const slots: { label: string; value: number }[] = [];
    for (let hour = START_HOUR; hour < END_HOUR; hour++) {
      for (let minute = 0; minute < 60; minute += SLOT_MINUTES) {
        const label = `${String(hour).padStart(2, "0")}:${String(
          minute
        ).padStart(2, "0")}`;
        const slotIndex =
          (hour - START_HOUR) * SLOTS_PER_HOUR + minute / SLOT_MINUTES;
        slots.push({ label, value: slotIndex });
      }
    }
    return slots;
  }, []);

  const handleSubmit = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault();
      onAdd({
        day,
        venue,
        start: startSlot / SLOTS_PER_HOUR,
        duration: durationSlots / SLOTS_PER_HOUR,
        title,
        color,
      });
      setTitle(DEFAULT_TITLE);
    },
    [day, venue, startSlot, durationSlots, title, color, onAdd]
  );

  return (
    <Box
      component="form"
      onSubmit={handleSubmit}
      sx={{
        display: "flex",
        gap: 1,
        alignItems: "center",
        p: 1,
        flexWrap: "wrap",
      }}
    >
      <FormControl size="small">
        <InputLabel id="day-label">Day</InputLabel>
        <Select
          labelId="day-label"
          value={day}
          label="Day"
          onChange={(e) => setDay(Number(e.target.value))}
        >
          {DAYS.map((dayName, index) => (
            <MenuItem key={index} value={index}>
              {dayName}
            </MenuItem>
          ))}
        </Select>
      </FormControl>

      <FormControl size="small">
        <InputLabel id="venue-label">Venue</InputLabel>
        <Select
          labelId="venue-label"
          value={venue}
          label="Venue"
          onChange={(e) => setVenue(Number(e.target.value))}
        >
          {venues.map((v, index) => (
            <MenuItem key={index} value={index}>
              {v.name}
            </MenuItem>
          ))}
        </Select>
      </FormControl>

      <FormControl size="small">
        <InputLabel id="start-label">Start</InputLabel>
        <Select
          labelId="start-label"
          value={startSlot}
          label="Start"
          onChange={(e) => setStartSlot(Number(e.target.value))}
          sx={{ minWidth: 110 }}
        >
          {timeSlots.map((slot) => (
            <MenuItem key={slot.value} value={slot.value}>
              {slot.label}
            </MenuItem>
          ))}
        </Select>
      </FormControl>

      <FormControl size="small">
        <InputLabel id="duration-label">Duration</InputLabel>
        <Select
          labelId="duration-label"
          value={durationSlots}
          label="Duration"
          onChange={(e) => setDurationSlots(Number(e.target.value))}
        >
          {DURATIONS.map((d) => (
            <MenuItem key={d.value} value={d.value}>
              {d.label}
            </MenuItem>
          ))}
        </Select>
      </FormControl>

      <TextField
        size="small"
        label="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <TextField
        size="small"
        type="color"
        label="Color"
        value={color}
        onChange={(e) => setColor(e.target.value)}
        sx={{ width: 56, padding: 0 }}
      />

      <Button type="submit" variant="contained" size="small">
        Add
      </Button>
    </Box>
  );
};

export default EventForm;
