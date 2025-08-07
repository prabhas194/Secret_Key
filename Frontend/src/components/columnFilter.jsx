import React from "react";
import { TextField, Select, MenuItem, FormControl, Slider, Box,} from "@mui/material";
import { DatePicker, TimePicker } from "@mui/x-date-pickers";
import dayjs from "dayjs";

export const textFilter = ({ column }) => (
  <TextField variant="standard" size="small" value={column.getFilterValue() ?? ""}
    onChange={(e) => column.setFilterValue(e.target.value)}
    sx={{
      input: {
        fontSize: "0.7rem", padding: "2px 4px", width: "100%",},
    }}/>

);

export const dateFilter = ({ column }) => {
  const value = column.getFilterValue() ?? null;

  return (
    <DatePicker format="yyyy-MM-dd" value={value ? new Date(value) : null}
      onChange={(newVal) => {
        const isoDate = newVal ? newVal.toISOString().slice(0, 10) : undefined;
        column.setFilterValue(isoDate);
      }}
      slotProps={{
        textField: { variant: "standard", size: "small", fullWidth: true },}}/>

  );
};

// export const timeFilter = ({ column }) => {
//   const value = column.getFilterValue();
//   const parsed = value ? dayjs(value, "hh:mm A") : null;

//   return (
//     <TimePicker
//       value={parsed}
//       onChange={(newVal) => {
//         if (!newVal || !dayjs(newVal).isValid()) {
//           column.setFilterValue(undefined);
//         } else {
//           const formatted = dayjs(newVal).format("hh:mm A");
//           column.setFilterValue(formatted);
//         }
//       }}
//       format="hh:mm A"
//       ampm
//       slotProps={{
//         textField: {
//           variant: "standard",
//           size: "small",
//           fullWidth: true,
//         },
//       }}
//     />
//   );
// };

export const selectFilter=({column})=>{
    const columnValues=column.getFacetedUniqueValues();
    const sortedOptions=Array.from(columnValues.keys()).filter(Boolean).sort();

    return (
        <FormControl fullWidth variant="standard" size="small">
            <Select displayEmpty value={column.getFilterValue() ?? ""} onChange={(e)=> column.setFilterValue(e.target.value || undefined)}>
                <MenuItem value="">All</MenuItem>
                {sortedOptions.map((option)=>(
                    <MenuItem key={option} value={option}>{option}</MenuItem>
                ))}
            </Select>
        </FormControl>
    )
}
export const equalsValue=(row,columnId,filterValue)=>{
    const cellValue=row.getValue(columnId);
    return String(cellValue)===String(filterValue);
}