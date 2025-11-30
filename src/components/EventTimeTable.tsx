import { useMemo, useCallback } from "react";
import {
  Box,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from "@mui/material";
import type { Event, Venue } from "../types";

interface EventTimeTableProps {
  venues: Venue[];
  events: Event[];
}

const EventTimeTable = ({ venues, events }: EventTimeTableProps) => {
  const CELL_HEIGHT = 80;
  const VENUE_WIDTH = 200;
  const START_HOUR = 9;
  const END_HOUR = 18;

  const generateTimeSlots = useCallback((): string[] => {
    const slots: string[] = [];
    for (let hour = START_HOUR; hour < END_HOUR; hour++) {
      for (let minute = 0; minute < 60; minute += 15) {
        slots.push(
          `${String(hour).padStart(2, "0")}:${String(minute).padStart(2, "0")}`
        );
      }
    }
    return slots;
  }, []);

  const getEventAtSlot = useCallback(
    (venueIndex: number, slotIndex: number): Event | undefined => {
      return events.find((event) => {
        if (event.venue !== venueIndex) return false;
        const eventStart = event.start * 4;
        const eventEnd = (event.start + event.duration) * 4;
        return slotIndex >= eventStart && slotIndex <= eventEnd;
      });
    },
    [events]
  );

  const isEventStart = useCallback(
    (event: Event, slotIndex: number): boolean => {
      return event.start * 4 === slotIndex;
    },
    []
  );

  const timeSlots = useMemo(() => generateTimeSlots(), [generateTimeSlots]);

  const cellStyles = useMemo(
    () => ({
      border: "1px solid #d0ccc4",
      padding: 0,
    }),
    []
  );

  const stickyHeaderStyle = useMemo(
    () => ({
      backgroundColor: "#e8e6e1",
      fontWeight: 600,
      fontSize: "14px",
      textAlign: "center" as const,
      position: "sticky" as const,
    }),
    []
  );

  const renderTimeCell = useCallback(
    (time: string) => (
      <TableCell
        sx={{
          width: 100,
          minWidth: 100,
          ...stickyHeaderStyle,
          left: 0,
          zIndex: 1,
          borderRight: "2px solid #d0ccc4 !important",
          height: CELL_HEIGHT,
        }}
      >
        {time}
      </TableCell>
    ),
    [stickyHeaderStyle]
  );

  const renderVenueCell = useCallback(
    (venue: Venue, venueIndex: number, slotIndex: number) => {
      const event = getEventAtSlot(venueIndex, slotIndex);

      if (!event) {
        return (
          <TableCell
            key={`${venue.name}-empty`}
            sx={{
              width: VENUE_WIDTH,
              minWidth: VENUE_WIDTH,
              backgroundColor: venue.color,
              height: CELL_HEIGHT,
            }}
          />
        );
      }

      if (!isEventStart(event, slotIndex)) return null;

      const rowSpan = event.duration * 4 + 1;

      const formatTime = (totalMinutes: number) => {
        const mins = Math.round(totalMinutes);
        const hh = Math.floor(mins / 60);
        const mm = mins % 60;
        return `${String(hh).padStart(2, "0")}:${String(mm).padStart(2, "0")}`;
      };

      const startMinutes = (START_HOUR + event.start) * 60;
      const endMinutes = (START_HOUR + event.start + event.duration) * 60;

      return (
        <TableCell
          key={`${venue.name}-${event.title}`}
          rowSpan={rowSpan}
          sx={{
            width: VENUE_WIDTH,
            minWidth: VENUE_WIDTH,
            backgroundColor: event.color,
            verticalAlign: "middle",
            padding: 0,
          }}
        >
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: "100%",
              height: "100%",
              minHeight: rowSpan * CELL_HEIGHT,
              padding: "8px",
              fontSize: "13px",
              fontWeight: 500,
              lineHeight: 1.3,
              textAlign: "center",
              color: "#333",
              whiteSpace: "pre-wrap",
            }}
          >
            <Box sx={{ display: "flex", flexDirection: "column", gap: 0.5 }}>
              <Box sx={{ fontSize: 12, fontWeight: 700 }}>{`${formatTime(
                startMinutes
              )} - ${formatTime(endMinutes)}`}</Box>
              <Box sx={{ fontSize: 13, fontWeight: 500 }}>{event.title}</Box>
            </Box>
          </Box>
        </TableCell>
      );
    },
    [getEventAtSlot, isEventStart]
  );

  return (
    <Box
      sx={{
        width: "100%",
        height: "calc(100vh - 48px)",
        backgroundColor: "#f5f5f5",
      }}
    >
      <TableContainer
        component={Paper}
        sx={{
          boxShadow: "none",
          border: "1px solid #d0ccc4",
          height: "100%",
          overflow: "auto",
          "& .MuiTableCell-root": cellStyles,
        }}
      >
        <Table stickyHeader>
          <TableHead>
            <TableRow>
              <TableCell
                sx={{
                  width: 100,
                  minWidth: 100,
                  ...stickyHeaderStyle,
                  left: 0,
                  zIndex: 3,
                  borderRight: "2px solid #d0ccc4 !important",
                  height: 80,
                }}
              >
                Time
              </TableCell>
              {venues.map((venue) => (
                <TableCell
                  key={venue.name}
                  sx={{
                    width: VENUE_WIDTH,
                    minWidth: VENUE_WIDTH,
                    ...stickyHeaderStyle,
                    top: 0,
                    zIndex: 2,
                    height: 80,
                  }}
                >
                  {venue.name}
                </TableCell>
              ))}
            </TableRow>
          </TableHead>

          <TableBody>
            {timeSlots.map((time, slotIndex) => (
              <TableRow key={time}>
                {renderTimeCell(time)}
                {venues.map((venue, venueIndex) =>
                  renderVenueCell(venue, venueIndex, slotIndex)
                )}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
};

export default EventTimeTable;
