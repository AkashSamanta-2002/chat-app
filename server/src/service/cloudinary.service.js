import fs from "fs";
import { v2 as cloudinary } from "cloudinary";

// Configure cloudinary
async function uploadInCloudinary(path) {
  // Configuration
  cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET, // Click 'View API Keys' above to copy your API secret
  });

  // Upload an image
  const uploadResult = await cloudinary.uploader
    .upload(path, {
      resource_type: "auto",
    })
    .catch((error) => {
      console.log("clodinary error : ", error);
    });

  fs.unlink(path, (err) => {
    if (err === null) {
      console.log("unlink success");
    } else {
      console.log("Unlink error : ", err);
    }
  });
  return uploadResult;
}

export default uploadInCloudinary;
