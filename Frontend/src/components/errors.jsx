import { useReactTable, flexRender, getCoreRowModel, getPaginationRowModel, getFilteredRowModel, getSortedRowModel, getFacetedRowModel, getFacetedUniqueValues, getFacetedMinMaxValues } from "@tanstack/react-table";
import { useState } from "react";
import { TextField, Box, Table, TableHead, TableBody, TableRow, TableCell, TableContainer, Paper, Button, Typography, Tooltip, Link, IconButton, Snackbar, InputAdornment } from "@mui/material";
import ContentCopyIcon from '@mui/icons-material/ContentCopy'
import { ArrowUpward, ArrowDownward, UnfoldMore, Search as SearchIcon,} from "@mui/icons-material";
import rawdata from "../trufflehog.json";
import { errorcolumn } from "./errorcolumns";

export default function Error() {

    const [globalFilter, setGlobalFilter] = useState('');
    const [sorting, setSorting] = useState([]);
    const [columnFilters, setColumnFilters] = useState([]);

    const [pagination, setPagination] = useState({
        pageIndex: 0,
        pageSize: 5,
    });
    const [snackOpen, setSnackOpen] = useState(false);

    const handleCopy = async (text) => {
        try {
            await navigator.clipboard.writeText(text);
            setSnackOpen(true);
        } catch (err) {
            console.error("Failed to copy: ", err);
        }
    };

    const maskKey = (key = "") => {
        if (key.length <= 6) {
            return "######";

        }
        const visible = key.slice(0, key.length - 6);
        const masked = "#".repeat(6);
        return `${visible}${masked}`;
    };


    const extractedData = rawdata.map((entry) => ({
        detector_name: entry.DetectorName,
        detector_description: entry.DetectorDescription,
        file_path: entry?.SourceMetadata?.Data?.Filesystem?.file || "N/A",
        line: entry?.SourceMetadata?.Data?.Filesystem?.line || "-",
        source: entry.SourceName,
        raw_key: entry.Raw || "-",
        verified: entry.Verified ? "Yes" : "No",
        rotation_guide: entry?.ExtraData?.rotation_guide || "-",
    }));

    const table = useReactTable({
        data: extractedData,
        columns: errorcolumn,
        state: { pagination, globalFilter, sorting, columnFilters },
        getPaginationRowModel: getPaginationRowModel(),
        getSortedRowModel: getSortedRowModel(),
        getFilteredRowModel: getFilteredRowModel(),
        getCoreRowModel: getCoreRowModel(),
        onPaginationChange: setPagination,
        onColumnFiltersChange: setColumnFilters,
        onSortingChange: setSorting,
        onGlobalFilterChange: setGlobalFilter,

        getFacetedRowModel: getFacetedRowModel(),
        getFacetedUniqueValues: getFacetedUniqueValues(),
        getFacetedMinMaxValues: getFacetedMinMaxValues(),

        

        globalFilterFn: (row, columnId, filterValue) => {
            return Object.values(row.original).some((val) =>
                String(val).toLowerCase().includes(filterValue.toLowerCase())
            );
        },

    });



    return (
        <Box p={4}>

            <Typography variant="h5" gutterBottom fontWeight="bold">
                🛠️ Error Report
            </Typography>
            <Box mb={2} display="flex" justifyContent="flex-end">
                <Box width="33%">
                    <TextField label="Search" variant="outlined" size="small" fullWidth value={globalFilter ?? ""}
                        onChange={(e) => setGlobalFilter(e.target.value)}
                        InputProps={{
                            startAdornment: (
                                <InputAdornment position="start">
                                    <SearchIcon />
                                </InputAdornment>
                            ),
                        }}
                    />
                </Box>
            </Box>

            <TableContainer component={Paper}
                sx={{
                    borderRadius: 2, boxShadow: 3, overflowX: "auto", maxHeight: "70vh",
                }}>

                <Table stickyHeader>

                    <TableHead>
                        {table.getHeaderGroups().map((headerGroup) => (
                            <TableRow key={headerGroup.id}>
                                {headerGroup.headers.map((header) => (
                                    <TableCell
                                        key={header.id}
                                        sx={{
                                            fontWeight: "bold", bgcolor: "#f0f0f0", py: 0.5, px: 1,
                                        }}>
                                            
                                        <Box display="flex" flexDirection="column" alignItems="flex-start" justifyContent="center">

                                            <Box display="flex" alignItems="center"
                                                sx={{
                                                    cursor: header.column.getCanSort() ? "pointer" : "default",
                                                }}
                                                onClick={header.column.getToggleSortingHandler()}
                                            >
                                                <span style={{ fontSize: "0.75rem", whiteSpace: "nowrap" }}>
                                                    {flexRender(
                                                        header.column.columnDef.header, header.getContext())}
                                                </span>

                                                <Box ml={0.5} display="flex" alignItems="center">
                                                    <ArrowUpward fontSize="inherit"
                                                        sx={{
                                                            opacity: header.column.getIsSorted() === "asc" ? 1 : 0.3,
                                                            fontSize: 14,}}/>
                                                    <ArrowDownward fontSize="inherit"
                                                        sx={{
                                                            opacity: header.column.getIsSorted() === "desc" ? 1 : 0.3,
                                                            fontSize: 14,}}/>
                                                </Box>
                                            </Box>


                                            {header.column.getCanFilter() && (
                                                <Box mt={0.5} sx={{ width: "fit-content" }}>
                                                    {flexRender(
                                                        header.column.columnDef.Filter,
                                                        header.getContext()
                                                    )}
                                                </Box>
                                            )}
                                        </Box>
                                    </TableCell>
                                ))}
                            </TableRow>
                        ))}
                    </TableHead>

                    <TableBody>
                        {table.getRowModel().rows.map((row) => (
                            <TableRow key={row.id} hover sx={{ "&:nth-of-type(odd)": { backgroundColor: "#fafafa" } }}>

                                {row.getVisibleCells().map((cell) => {
                                    const columnId = cell.column.id;
                                    const value = cell.getValue();

                                    if (columnId === "file_path") {
                                        return (
                                            <TableCell key={cell.id}>
                                                <Box display="flex" alignItems="center" gap={1}>
                                                    <Tooltip title="Copy file path">
                                                        <IconButton size="small" onClick={() => handleCopy(value)}>
                                                            <ContentCopyIcon fontSize="small" />

                                                        </IconButton>
                                                    </Tooltip>
                                                    <Typography variant="body2"
                                                        sx={{
                                                            overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", maxWidth: 250,
                                                        }}>{value}</Typography>
                                                </Box>
                                            </TableCell>
                                        );
                                    }

                                    if (columnId === "raw_key") {
                                        return (
                                            <TableCell key={cell.id}>
                                                <span style={{ fontFamily: "monospace" }}> {maskKey(value)} </span>
                                            </TableCell>
                                        );
                                    }
                                    if (columnId === "verified") {
                                        const isVerified = value === "Yes";
                                        return (
                                            <TableCell key={cell.id}>
                                                <Typography sx={{ fontWeight: 600, color: isVerified ? "green" : "red" }}>
                                                    {value}
                                                </Typography>
                                            </TableCell>
                                        )
                                    }

                                    if (columnId === "rotation_guide" && value !== "-") {
                                        return (
                                            <TableCell key={cell.id}>
                                                <Link href={value} target="_blank" rel="noopener" underline="hover">
                                                    View Guide
                                                </Link>
                                            </TableCell>
                                        );
                                    }


                                    return (
                                        <TableCell key={cell.id}>
                                            <Tooltip title={String(value)} arrow>
                                                <span style={{ whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", display: "block", maxWidth: 200 }}>
                                                    {value}
                                                </span>
                                            </Tooltip>
                                        </TableCell>
                                    );
                                })}
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </TableContainer>


            <Box mt={3} display="flex" justifyContent="center" gap={2} flexWrap="wrap">
                <Button variant="outlined" onClick={() => table.setPageIndex(0)}>
                    First Page
                </Button>
                <Button variant="outlined" disabled={!table.getCanPreviousPage()} onClick={() => table.previousPage()}>
                    Previous
                </Button>

                <Button variant="outlined" disabled={!table.getCanNextPage()} onClick={() => table.nextPage()}>
                    Next
                </Button>

                <Button variant="outlined" onClick={() => table.setPageIndex(table.getPageCount() - 1)}>
                    Last Page
                </Button>
            </Box>
            <Snackbar open={snackOpen} autoHiddeDuration={2000} onClose={() => setSnackOpen(false)} message="File path copied!"
                anchorOrigin={{ vertical: "bottom", horizontal: "center" }} />
        </Box>
    );
}
