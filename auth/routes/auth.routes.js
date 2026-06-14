import {Router} from 'express';
import * as authController from '../controllers/auth.controller.js'


const authRouter = Router();

//?Iska mtlb ye pura api +Suffix = api/auth/register
//?route is used to declare the api's

authRouter.post("/register", authController.registerUser);


export default authRouter;