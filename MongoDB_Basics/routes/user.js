import express from 'express';

import {handleGetAllusers, handleGetUserById, handleUpdateUserbyId, handleDeleteUserbyId, handleCreateNewUser} from '../controllers/user.js';

const router = express.Router();

router.route("/")
.get(handleGetAllusers)
.post(handleCreateNewUser);

router
  .route('/:id') 
  .get(handleGetUserById)
  .patch(handleUpdateUserbyId)
  .delete(handleDeleteUserbyId);

export default router;