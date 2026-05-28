import Message from "../models/message.models.js";

export const uploadFile = async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ error: "No file uploaded" });
        }

        // In a real app, you'd upload to Cloudinary here
        // For now, we use the local path (make sure 'uploads' is served statically)
        const fileUrl = `/uploads/${req.file.filename}`;
        
        res.status(201).json({ 
            message: "File uploaded successfully",
            fileUrl 
        });
    } catch (error) {
        console.error("Error in uploadFile: ", error.message);
        res.status(500).json({ error: "Internal server error" });
    }
};
