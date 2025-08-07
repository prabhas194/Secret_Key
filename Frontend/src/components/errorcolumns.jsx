import React from "react";
import { selectFilter,textFilter, equalsValue } from "./columnFilter";
import { Checkbox } from "@mui/material";


export const errorcolumn =[

    




    {
        header: "Detector_Name",
        accessorKey: "detector_name",
        Filter: selectFilter,
        filterFn: "equalsString",
        
    },
    {
        header: "Detector_Description",
        accessorKey: "detector_description",
        
    },
    {
        header: "File_Path",
        accessorKey: "file_path",
        
    },
    {
        header: "Line",
        accessorKey: "line",
        Filter: selectFilter,
        filterFn: equalsValue,
        
    },
    {
        header: "Source",
        accessorKey: "source",
        Filter: selectFilter,
        filterFn: "equalsString",
        
    },
    
    {
        header: "Raw_Key",
        accessorKey: "raw_key",
        
    },
    {
        header: "Verified",
        accessorKey: "verified",
        Filter: selectFilter,
        filterFn: "equalsString",
        
    },
    {
        header: "Rotation_Guide",
        accessorKey: "rotation_guide",
        
    },
]