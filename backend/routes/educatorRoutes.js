import  express  from "express";
import {updateRoleToEducator} from '../controllers/educatorController.js';

const educatorRouter=express.Router()

educatorRouter.get('/opdate-role',updateRoleToEducator)

export default educatorRouter; 