import React, { useState } from "react";
import { Box, Button, Container, Paper, TextField, Typography, Stack} from "@mui/material";
import AddCircleOutlineIcon from "@mui/icons-material/AddCircleOutline";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function AddProjects({ onAddProject }) {
    const navigate = useNavigate();

    const [projects, setProjects] = useState({
        name: "",
        description: "",
        github: ""
    });

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [result, setResult] = useState(null);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setProjects((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError("");
        setResult(null);

        try {
            const response = await axios.post(
                "http://10.109.84.241:8000/api/add-project/",
                {
                    name: projects.name,
                    description: projects.description,
                    repo_url: projects.github
                }
            );

            console.log("API Response:", response.data);

            if (response.data && response.data.leaks) {
                setResult(response.data);
                if (onAddProject) {
                    onAddProject(response.data);
                }
            } else {
                setError("Unexpected response format.");
            }
        } catch (err) {
            console.error("Request failed:", err);
            if (err.response && err.response.data) {
                setError(err.response.data.details || "An error occurred.");
            } else {
                setError("Failed to connect to server.");
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <Container maxWidth="sm">
            <Paper elevation={6} sx={{ p: 4, mt: 6, borderRadius: 3 }}>
                <Stack spacing={3}>
                    <Box display="flex" alignItems="center" gap={1}>
                        <AddCircleOutlineIcon color="primary" />
                        <Typography variant="h5" fontWeight="bold">
                            Add New Project
                        </Typography>
                    </Box>

                    <TextField label="Project Name" name="name" fullWidth required value={projects.name} onChange={handleChange} />

                    <TextField label="Description" name="description" fullWidth required multiline minRows={3} value={projects.description} onChange={handleChange} />

                    <TextField label="GitHub" name="github" type="url" fullWidth required value={projects.github} onChange={handleChange}/>

                    <Button variant="contained" size="large" onClick={handleSubmit} sx={{ alignSelf: "flex-end", mt: 2 }} disabled={loading}
>
                        {loading ? "Scanning..." : "Add"}
                    </Button>

                    
                </Stack>
            </Paper>
        </Container>
    );
}