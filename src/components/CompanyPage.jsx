import { useContext, useEffect, useState } from "react";
import { CompanyContext } from "../context/CompanyContext";
import Pagination from "@mui/material/Pagination";
import { useCompanies } from "../hooks/useCompanies";


import {
    Box,
    TextField,
    MenuItem,
    FormControl,
    Select,
    InputLabel,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Paper
} from "@mui/material";

export default function CompanyPage() {
    const {
        companies,
        setCompanies,
        filters,
        setFilters,
        sortOrder,
        setSortOrder,
        loading,
        setLoading,
        error,
        setError,
    } = useContext(CompanyContext);

    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 10;

    useEffect(() => {
        const loadData = async () => {
            try {
                setLoading(true);
                const res = await fetch("/companies.json");
                const json = await res.json();
                setCompanies(json);
            } catch (err) {
                setError("Failed to load company data");
            } finally {
                setLoading(false);
            }
        };
        loadData();
    }, []);

    let filtered = companies.filter((c) =>
        c.name.toLowerCase().includes(filters.name.toLowerCase()) &&
        (filters.location ? c.location === filters.location : true) &&
        (filters.industry ? c.industry === filters.industry : true)
    );

    filtered = filtered.sort((a, b) =>
        sortOrder === "asc"
            ? a.name.localeCompare(b.name)
            : b.name.localeCompare(a.name)
    );

    const totalPages = Math.ceil(filtered.length / itemsPerPage);
    const paginatedData = filtered.slice(
        (currentPage - 1) * itemsPerPage,
        currentPage * itemsPerPage
    );

    return (
        <div
            style={{
                maxWidth: "900px",
                margin: "0 auto",
                padding: "20px",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                textAlign: "center",
            }}
        >
            <h2 style={{ marginBottom: 20 }}>Company Directory</h2>

            <Box display="flex" gap={2} justifyContent="center" mb={3}>
                <TextField
                    label="Search by Name"
                    size="small"
                    value={filters.name}
                    onChange={(e) => setFilters({ ...filters, name: e.target.value })}
                />

                <FormControl size="small" sx={{ minWidth: 130 }}>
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

                <FormControl size="small" sx={{ minWidth: 130 }}>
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

                <FormControl size="small" sx={{ minWidth: 130 }}>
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

            <TableContainer
                component={Paper}
                elevation={3}
                sx={{
                    maxWidth: 800,
                    margin: "0 auto",
                    mt: 2,
                }}
            >
                <Table>
                    <TableHead>
                        <TableRow sx={{ backgroundColor: "#f0f0f0" }}>
                            <TableCell align="center"><strong>ID</strong></TableCell>
                            <TableCell align="center"><strong>Name</strong></TableCell>
                            <TableCell align="center"><strong>Location</strong></TableCell>
                            <TableCell align="center"><strong>Industry</strong></TableCell>
                        </TableRow>
                    </TableHead>

                    <TableBody>
                        {paginatedData.map((company, index) => (
                            <TableRow key={index}>
                                <TableCell align="center">
                                    {(currentPage - 1) * itemsPerPage + index + 1}
                                </TableCell>
                                <TableCell align="center">{company.name}</TableCell>
                                <TableCell align="center">{company.location}</TableCell>
                                <TableCell align="center">{company.industry}</TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </TableContainer>

            <Pagination
                count={totalPages}
                page={currentPage}
                onChange={(event, value) => setCurrentPage(value)}
                color="primary"
                sx={{
                    mt: 3,
                    display: "flex",
                    justifyContent: "center",
                }}
            />
        </div>
    );
}
