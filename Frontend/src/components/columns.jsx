import { textFilter, dateFilter } from "./columnFilter";
import { Checkbox } from "@mui/material";

export const columns = (table)=> [

    {
    id: "select",
    header: ({ table }) => (
      <Checkbox
        indeterminate={
          table.getIsSomeRowsSelected() && !table.getIsAllRowsSelected()
        }
        checked={table.getIsAllRowsSelected()}
        onChange={table.getToggleAllRowsSelectedHandler()}/>
    ),
    cell: ({ row }) => (
      <Checkbox checked={row.getIsSelected()}
        disabled={!row.getCanSelect()}
        onChange={row.getToggleSelectedHandler()}/>
    ),
  },



  {
    header: "Project Name",
    accessorKey: "project_name",
    Filter: textFilter,
    filterFn: "includesString",
  },
  {
    header: "Date",
    accessorKey: "date",
    Filter: dateFilter,
    filterFn: (row, columnId, filterValue) => {
      const cellValue = row.getValue(columnId)?.slice(0, 10);
      return cellValue === filterValue;
    },
  },

  {
    header: "Time",
    accessorKey: "time",
    Filter: textFilter,
    filterFn: "includesString",
  },



// {
//   header: "Time",
//   accessorKey: "time",
//   Filter: timeFilter,
//   filterFn: (row, columnId, filterValue) => {
//     if (!filterValue) return true;

//     const cellValue = row.getValue(columnId); // e.g., "03:45 PM"

//     // Parse both values using dayjs
//     const cellTime = dayjs(cellValue, "hh:mm A");
//     const selectedTime = dayjs(filterValue, "hh:mm A");

//     // Only match if both are valid and match exactly
//     return (
//       cellTime.isValid() &&
//       selectedTime.isValid() &&
//       cellTime.format("hh:mm A") === selectedTime.format("hh:mm A")
//     );
//   },
// },



  {
    header: "Error",
    accessorKey: "error",
  },
];
