import { useContext } from "react";
import { CompanyContext } from "../context/CompanyContext";
import { Box, TextField, MenuItem, FormControl, Select, InputLabel } from "@mui/material";

export default function Filters() {
  const { filters, setFilters, sortOrder, setSortOrder } = useContext(CompanyContext);

  return (
    <Box display="flex" gap={2} mb={3}>
      <TextField
        label="Search by name"
        variant="outlined"
        size="small"
        value={filters.name}
        onChange={(e) => setFilters({ ...filters, name: e.target.value })}
      />

      <FormControl size="small" sx={{ minWidth: 150 }}>
        <InputLabel>Location</InputLabel>
        <Select
          value={filters.location}
          label="Location"
          onChange={(e) => setFilters({ ...filters, location: e.target.value })}
        >
          <MenuItem value="">All</MenuItem>
          <MenuItem value="India">India</MenuItem>
          <MenuItem value="USA">USA</MenuItem>
        </Select>
      </FormControl>

      <FormControl size="small" sx={{ minWidth: 150 }}>
        <InputLabel>Industry</InputLabel>
        <Select
          value={filters.industry}
          label="Industry"
          onChange={(e) => setFilters({ ...filters, industry: e.target.value })}
        >
          <MenuItem value="">All</MenuItem>
          <MenuItem value="Tech">Tech</MenuItem>
          <MenuItem value="Finance">Finance</MenuItem>
          <MenuItem value="IT Services">IT Services</MenuItem>
        </Select>
      </FormControl>

      <FormControl size="small" sx={{ minWidth: 150 }}>
        <InputLabel>Sort</InputLabel>
        <Select
          value={sortOrder}
          label="Sort"
          onChange={(e) => setSortOrder(e.target.value)}
        >
          <MenuItem value="asc">A → Z</MenuItem>
          <MenuItem value="desc">Z → A</MenuItem>
        </Select>
      </FormControl>
    </Box>
  );
}
