// File type and size validation
export const validateFile = (file) => {
  const validTypes = [
    "image/png",
    "image/jpeg",
    "application/pdf",
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  ];
  const maxSize = 5 * 1024 * 1024; 
  if (!validTypes.includes(file.type)) {
    return "Invalid file type. Only PNG, JPG, JPEG, PDF, DOCX allowed.";
  }
  if (file.size > maxSize) {
    return "File size exceeds 5MB.";
  }
  return null;
};
