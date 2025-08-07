import React, {useState, useRef} from "react";
import { Card, CardContent, Typography, Grid, IconButton, Link, Box, Tooltip, Chip, Button,} from "@mui/material";
import GitHubIcon from "@mui/icons-material/GitHub";
import FolderIcon from "@mui/icons-material/Folder";
import { useNavigate } from "react-router-dom";
import {useDrag, useDrop} from "react-dnd";



function DragAndDrop({project,index,moveProjects,navigate}){
  const ref=useRef(null);


  const [, drop]=useDrop({
    accept: "projects",
    hover(item){
      if(!ref.current || item.index===index){
        return ;
      }
      moveProjects(item.index,index);
      item.index=index;
    }
  });

  const [{isDragging},drag]=useDrag({
    type: "projects",
    item: {index},

    collect: (monitor)=>({
      isDragging: monitor.isDragging(),
    }),
  });

  
  drag(drop(ref));

  return (
    <div ref={ref} style={{opacity: isDragging ? 0.4:1}}>
      <Card elevation={3} sx={{borderRadius: 3, transition: "0.3s", height: "100%", "&:hover": {
        boxShadow: 6,transform: "translateY(-3px)",
      },}}>
        <CardContent sx={{display: "flex", flexDirection: "column", gap: 1}}>
          <Box display="flex" alignItems="center">
            <FolderIcon color="primary" sx={{mr:1}}/>
            <Typography variant="h6" sx={{fontWeight: "medium", cursor: "pointer", "&:hover": {textDecoration: "underline"},}}
            onClick={()=> navigate("/errors", {state: {projectName: project.name}})}>
              {project.name}
            </Typography>

          </Box>
          <Typography variant="body2" color="text.secondary">
            {project.description}
          </Typography>

                  
          <Box mt={1}>
            <Chip label="Active" size="small" color="success" />
          </Box>

          <Box display="flex" justifyContent="flex-end" mt={2}>
            <Tooltip title="View on GitHub">
            <IconButton component={Link} href={project.github} target="_blank" rel="noopener noreferrer"
              aria-label={`GitHub link for ${project.name}`}>

          <GitHubIcon />
          </IconButton>
          </Tooltip>
        </Box>

        </CardContent>


      </Card>
    </div>

  )
}

export default function Projects({ projectList }) {
  const navigate = useNavigate();

  const [projects,setProjects]=useState(projectList);

  const moveProjects=(fromIndex,toIndex)=>{
    const updated=[...projects];
    const [moved]=updated.splice(fromIndex,1);
    updated.splice(toIndex,0,moved);
    setProjects(updated);
  };

  return (
    <Box sx={{padding: 4}}>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
        <Typography variant="h4" fontWeight="bold">
          Projects
        </Typography>
        <Button variant="contained" onClick={()=> navigate("/addprojects")}>
         + Add Project
        </Button>
      </Box>

      <Grid container spacing={3}>
        {projects.map((project,index)=>(
          <Grid item xs={12} sm={6} md={4} key={index}>
            <DragAndDrop project={project} index={index} moveProjects={moveProjects} navigate={navigate}/>
      </Grid>
        ))}
        </Grid>
    </Box>
    
  );
}
  

  



