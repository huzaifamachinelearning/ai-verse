import express from 'express'
import { protect } from '../middleware/auth.js'
import {
  getMyTools, getTools, getToolsBySpecialCategory, getToolByName, addTool, createGroup, deleteGroup,
  saveTool, assignToolToGroup, deleteSavedTool
} from '../controllers/toolController.js'

const router = express.Router()


router.get('/all', getTools)
router.get('/category', getToolsBySpecialCategory)
router.get('/name/:name', getToolByName)
router.post('/add', addTool)

// Protected routes (authentication required)
router.use(protect)

router.get('/', getMyTools)

router.post('/group', createGroup)
router.delete('/group/:id', deleteGroup)
router.post('/save', saveTool)
router.put('/assign', assignToolToGroup)
router.delete('/tool/:id', deleteSavedTool)

export default router