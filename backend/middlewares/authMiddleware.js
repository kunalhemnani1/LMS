// import { clerkClient } from "@clerk/express";

// export  const protectEducator=async(req,res,next)=>{
//     try{
//         const userId=req.auth.userId
//         const response=await clerkClient.users.getUser(userId)

//         if(response.publicMetadata.role !== 'educator'){
//             return res.json({success:false,message:'unauthorizwd Access'})
//         }
//         next()
//     } catch(error){
//         res.json({success:false,message:error.message})
//     }
// }

import { clerkClient } from "@clerk/express";

export const protectEducator = async (req, res, next) => {
  try {
    // Ensure auth data exists
    if (!req.auth || !req.auth.userId) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized: Missing or invalid Clerk token",
      });
    }

    const userId = req.auth.userId;
    const response = await clerkClient.users.getUser(userId);

    if (response.publicMetadata.role !== "educator") {
      return res.status(403).json({
        success: false,
        message: "Access denied: Not an educator",
      });
    }

    next();
  } catch (error) {
    console.error("Error in protectEducator:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error in educator protection",
      error: error.message,
    });
  }
};
