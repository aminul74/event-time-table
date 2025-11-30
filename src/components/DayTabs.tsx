import React, { useMemo, useCallback } from "react";
import { Tabs, Tab, Box, Typography, useTheme } from "@mui/material";

export interface DayItem {
  day: string;
  date: string;
}

interface DayTabsProps {
  selectedDay: number;
  setSelectedDay: (day: number) => void;
  days?: DayItem[];
}

const DEFAULT_DAYS: DayItem[] = [
  { day: "Monday", date: "2025-12-01" },
  { day: "Tuesday", date: "2025-12-02" },
  { day: "Wednesday", date: "2025-12-03" },
  { day: "Thursday", date: "2025-12-04" },
  { day: "Friday", date: "2025-12-05" },
  { day: "Saturday", date: "2025-12-06" },
  { day: "Sunday", date: "2025-12-07" },
];

const DayTabs: React.FC<DayTabsProps> = ({
  selectedDay,
  setSelectedDay,
  days,
}) => {
  const theme = useTheme();

  const daysList = useMemo(() => (days?.length ? days : DEFAULT_DAYS), [days]);

  const handleTabChange = useCallback(
    (_e: React.SyntheticEvent, newValue: number) => {
      setSelectedDay(newValue);
    },
    [setSelectedDay]
  );

  const tabLabelStyles = useMemo(
    () => ({
      display: "flex",
      flexDirection: "column" as const,
      alignItems: "center",
    }),
    []
  );

  return (
    <Box
      sx={{
        width: "100%",
        backgroundColor: "#e8e6e1",
        borderBottom: 1,
        borderColor: "divider",
        display: "flex",
        alignItems: "center",
        gap: 1,
        px: 1,
      }}
    >
      <Tabs
        value={selectedDay}
        onChange={handleTabChange}
        variant="scrollable"
        scrollButtons="auto"
        allowScrollButtonsMobile
        aria-label="day tabs"
        sx={{
          flex: 1,
          "& .MuiTab-root": {
            textTransform: "none",
            minWidth: 100,
            px: 1,
          },
          "& .Mui-selected": {
            fontWeight: 600,
            color: theme.palette.text.primary,
          },
          "& .MuiTabScrollButton-root": {
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            minWidth: 36,
          },
        }}
      >
        {daysList.map((day, index) => (
          <Tab
            key={`${day.day}-${day.date}`}
            value={index}
            sx={{ flex: { xs: "none", sm: 1 } }}
            label={
              <Box sx={tabLabelStyles}>
                <Typography variant="body2" sx={{ fontWeight: 600 }}>
                  {day.day}
                </Typography>
                <Typography variant="caption" sx={{ opacity: 0.9 }}>
                  {day.date}
                </Typography>
              </Box>
            }
          />
        ))}
      </Tabs>
    </Box>
  );
};

export default DayTabs;
