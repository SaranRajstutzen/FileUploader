import React, { useState } from "react";
import {
  Box,
  Button,
  Typography,
  Card,
  CardContent,
  Grid,
  IconButton,
} from "@mui/material";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import DescriptionIcon from "@mui/icons-material/Description";
import { X } from "lucide-react";
import "../style/upload.css";

function Spinner() {
  return <div className="spinner"></div>;
}

export default function FileUploader() {
  const [files, setFiles] = useState([]);

  const validTypes = [
    "image/png",
    "image/jpeg",
    "application/pdf",
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  ];
  const maxSize = 5 * 1024 * 1024;

  const handleFileChange = (event) => {
    const selectedFiles = Array.from(event.target.files);

    const validated = selectedFiles
      .map((file) => {
        if (!validTypes.includes(file.type)) {
          alert(`❌ Invalid file type: ${file.name}`);
          return null;
        }
        if (file.size > maxSize) {
          alert(`❌ File too large (max 5MB): ${file.name}`);
          return null;
        }
        return {
          id: Date.now() + file.name,
          file,
          previewUrl: file.type.startsWith("image/")
            ? URL.createObjectURL(file)
            : null,
          status: "pending",
        };
      })
      .filter(Boolean);

    setFiles((prev) => [...prev, ...validated]);
    event.target.value = "";
  };

  const handleRemove = (id) => {
    setFiles((prev) => prev.filter((f) => f.id !== id));
  };

  const simulateUpload = (id) => {
    setFiles((prev) =>
      prev.map((f) => (f.id === id ? { ...f, status: "uploading" } : f))
    );

    setTimeout(() => {
      const success = Math.random() > 0.2;
      setFiles((prev) =>
        prev.map((f) =>
          f.id === id ? { ...f, status: success ? "success" : "error" } : f
        )
      );
    }, 2000);
  };

  const handleUploadAll = () => {
    files.forEach((file) => {
      if (file.status === "pending" || file.status === "error") {
        simulateUpload(file.id);
      }
    });
  };

  return (
    <Box className="file-uploader-container">
      <Card
        sx={{
          width: "100%",
          maxWidth: 800,
          p: 3,
          boxShadow: 5,
          borderRadius: 3,
        }}
      >
        <CardContent>
          <Typography
            variant="h6"
            align="center"
            gutterBottom
            sx={{ fontWeight: "bold" }}
          >
            File Upload
          </Typography>

          <Box display="flex" justifyContent="center" mb={1.5}>
            <Button
              variant="contained"
              component="label"
              startIcon={<CloudUploadIcon />}
              sx={{ backgroundColor: "#1976d2" }}
            >
              Choose Files
              <input type="file" hidden multiple onChange={handleFileChange} />
            </Button>
          </Box>

          <Typography
            variant="body2"
            align="center"
            color="textSecondary"
            sx={{ mb: 2 }}
          >
            Accepted: <b>.png, .jpg, .jpeg, .pdf, .docx</b>
            <br />
            Max size: <b>5 MB per file</b>
          </Typography>

          <Grid container spacing={2}>
            {files.map((file) => (
              <Grid item xs={12} sm={6} md={4} lg={3} key={file.id}>
                <Box
                  sx={{
                    display: "flex",
                    flexDirection: { xs: "column", sm: "row" },
                    alignItems: "center",
                    justifyContent: "space-between",
                    p: 1.5,
                    border: "1px solid #ddd",
                    borderRadius: 2,
                    backgroundColor: "#fff",
                    position: "relative",
                    textAlign: { xs: "center", sm: "left" },
                    gap: { xs: 1, sm: 0 },
                  }}
                >
                  <IconButton
                    size="small"
                    sx={{ position: "absolute", top: -2, right: -2 }}
                    onClick={() => handleRemove(file.id)}
                  >
                    <X size={16} />
                  </IconButton>

                  {file.previewUrl ? (
                    <img
                      src={file.previewUrl}
                      alt="preview"
                      style={{
                        width: 40,
                        height: 40,
                        objectFit: "cover",
                        borderRadius: 4,
                      }}
                    />
                  ) : (
                    <DescriptionIcon sx={{ fontSize: 40, color: "#555" }} />
                  )}

                  <Typography
                    variant="body2"
                    noWrap
                    sx={{
                      mt: { xs: 1, sm: 0 },
                      maxWidth: { xs: "100%", sm: "150px" },
                      textAlign: { xs: "center", sm: "left" },
                    }}
                  >
                    {file.file.name.length > 7
                      ? file.file.name.slice(0, 4) + "..."
                      : file.file.name}
                  </Typography>

                  <Box>
                    {file.status === "uploading" && <Spinner />}
                    {file.status === "success" && <span>✅</span>}
                    {file.status === "error" && (
                      <Button
                        size="small"
                        variant="text"
                        color="error"
                        sx={{
                          fontSize: "0.7rem",
                          p: 0,
                          minWidth: "auto",
                          textTransform: "none",
                        }}
                        onClick={() => simulateUpload(file.id)}
                      >
                        Retry
                      </Button>
                    )}
                  </Box>
                </Box>
              </Grid>
            ))}
          </Grid>

          {files.length > 0 && (
            <Box mt={3}>
              <Button
                fullWidth
                variant="contained"
                sx={{
                  backgroundColor: "green",
                  "&:hover": { backgroundColor: "#2e7d32" },
                }}
                onClick={handleUploadAll}
              >
                Upload All
              </Button>
            </Box>
          )}
        </CardContent>
      </Card>
    </Box>
  );
}
