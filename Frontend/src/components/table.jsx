import { useReactTable, flexRender, getCoreRowModel, getPaginationRowModel, getSortedRowModel, getFilteredRowModel,} from "@tanstack/react-table";
import { Box, Table, TableHead, TableBody, TableRow, TableCell, TableContainer, Paper, TextField, Button, InputAdornment,} from "@mui/material";
import { ArrowUpward, ArrowDownward, UnfoldMore, Search as SearchIcon,} from "@mui/icons-material";

import { useState } from "react";
import { useLocation } from "react-router-dom";
import { columns } from "./columns";
import mData from "../MOCK_DATA.json";

export default function ErrorTable() {
  const location = useLocation();
  const projectName = location.state?.projectName || "";

  const [globalFilter, setGlobalFilter] = useState("");
  const [columnFilters, setColumnFilters] = useState([]);
  const [sorting, setSorting] = useState([]);
  const [pagination, setPagination] = useState({
    pageIndex: 0,
    pageSize: 5,
  });

  const table = useReactTable({
    data: mData,
    columns,
    state: {
      columnFilters,
      globalFilter,
      sorting,
      pagination,
    },
    onGlobalFilterChange: setGlobalFilter,
    onColumnFiltersChange: setColumnFilters,
    onSortingChange: setSorting,
    onPaginationChange: setPagination,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    enableRowSelection: true,
    globalFilterFn: (row, columnId, filterValue) => {
      return Object.values(row.original).some((val) =>
        String(val).toLowerCase().includes(filterValue.toLowerCase())
      );
    },
  });

  table.setOptions((prev) => ({
    ...prev,
    columns: columns(table),
  }));

  return (
    <Box p={4}>
     
      <Box mb={2} display="flex" justifyContent="flex-end">
        <Box width="33%">
          <TextField label="Search" variant="outlined" size="small" fullWidth
            value={globalFilter ?? ""}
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

      <TableContainer component={Paper} sx={{ borderRadius: 2, boxShadow: 3 }}>
        <Table size="small">
          <TableHead>
  {table.getHeaderGroups().map((headerGroup) => (
    <TableRow key={headerGroup.id}>
      {headerGroup.headers.map((header) => (
        <TableCell key={header.id}
          sx={{
            fontWeight: "bold", bgcolor: "#f0f0f0", py: 0.5, px: 1,}}>

          <Box display="flex" flexDirection="column" alignItems="flex-start" justifyContent="center">
          
            <Box display="flex" alignItems="center"
              sx={{
                cursor: header.column.getCanSort() ? "pointer" : "default",
              }}
              onClick={header.column.getToggleSortingHandler()}>

              <span style={{ fontSize: "0.75rem", whiteSpace: "nowrap" }}>
                {flexRender(
                  header.column.columnDef.header,
                  header.getContext()
                )}
              </span>

              <Box ml={0.5} display="flex" alignItems="center">
                <ArrowUpward fontSize="inherit"
                  sx={{
                    opacity: header.column.getIsSorted() === "asc" ? 1 : 0.3, fontSize: 14, }}/>

                <ArrowDownward fontSize="inherit"
                  sx={{
                    opacity: header.column.getIsSorted() === "desc" ? 1 : 0.3,fontSize: 14,}}/>

              </Box>
            </Box>

           
            {header.column.getCanFilter() && (
              <Box mt={0.5} sx={{ width: "fit-content" }}>
                {flexRender(
                  header.column.columnDef.Filter, header.getContext())}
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
              <TableRow key={row.id} hover
                sx={{
                  "&:nth-of-type(odd)": { backgroundColor: "#fafafa" },
                }}
              >
                {row.getVisibleCells().map((cell) => (
                  <TableCell key={cell.id}
                    sx={{
                      py: 0.5, px: 1, fontSize: "0.75rem",
                    }}
                  >
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </TableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      
      <Box mt={2} display="flex" justifyContent="center" gap={2}>
        <Button variant="outlined" onClick={() => table.setPageIndex(0)} disabled={!table.getCanPreviousPage()}>
          First Page
        </Button>

        <Button variant="outlined" onClick={() => table.previousPage()} disabled={!table.getCanPreviousPage()}>
          Previous
        </Button>

        <Button variant="outlined" onClick={() => table.nextPage()} disabled={!table.getCanNextPage()}>
          Next
        </Button>
        <Button variant="outlined" onClick={() => table.setPageIndex(table.getPageCount() - 1)} disabled={!table.getCanNextPage()}>
          Last Page
        </Button>
      </Box>
    </Box>
  );
}
