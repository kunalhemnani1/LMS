import {clerkClient} from '@clerk/express'

export const updateRoleToEducator=async ()=>{
    try{
        const userId=req.auth.userId
        await clerkClient.users.updateUserMetadata(userId,{
            publicMetadata:{
                role:'educator',
            }
        })
        resizeBy.json({success:true,message:"You can publish a course now"})
    } catch(error){
        resizeBy.json({success:false,message:error.message})
    }
}