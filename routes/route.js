import express from  'express';
const route = express.Router();

import {getAllReacord,createNewReacord,readReacordById,updateReacordById,deleteReacordById} from '../controllers/crudController.js';

route.get ('/',getAllReacord);

route.post ('/create',createNewReacord);

route.get ('/read/:id',readReacordById);

route.post ('/update/:id',updateReacordById);

route.get ('/delete/:id',deleteReacordById);

export default route;