import mongoose from 'mongoose'
import Tool from '../models/Tool.js'
import Group from '../models/Group.js'
import SavedTool from '../models/SavedTool.js'

// GET all saved tools & groups for user
export const getMyTools = async (req, res) => {
  try {
    const groups = await Group.find({ user: req.user.id })
  .populate({
    path: 'tools',
    populate: {
      path: 'tool',   // field inside SavedTool
      model: 'Tool'
    }
  });
    const savedTools = await SavedTool.find({ user: req.user.id, group: null }).populate('tool')
    res.json({ groups, savedTools })
  } catch (err) {
    res.status(500).json({ message: `Server error ${err}` })
  }
}

// CREATE group
export const createGroup = async (req, res) => {
  const { name } = req.body
  try {
    const group = await Group.create({ name, user: req.user.id })
    res.json(group)
  } catch (err) {
    res.status(500).json({ message: 'Failed' })
  }
}

// DELETE group
export const deleteGroup = async (req, res) => {
  try {
    
    await SavedTool.updateMany({ group: req.params.id }, { group: null })
    await Group.findByIdAndDelete(req.params.id)
    
    res.json({ message: 'Deleted' })
  } catch (err) {
    res.status(500).json({ message: 'Failed' })
  }
}

// SAVE a tool (from tool page)
export const saveTool = async (req, res) => {
  const { toolId } = req.body
  try {
    // Check if tool exists
    const tool = await mongoose.model('Tool').findById(toolId)
    if (!tool) {
      return res.status(404).json({ message: 'Tool not found' })
    }

    // Check if user already saved this tool
    const existingSave = await SavedTool.findOne({ user: req.user.id, tool: toolId })
    if (existingSave) {
      return res.status(400).json({ message: 'Tool already saved' })
    }

    const savedTool = await SavedTool.create({
      user: req.user.id,
      tool: toolId,
      group: null
    })
    await savedTool.populate('tool')
    res.json(savedTool)
  } catch (err) {
    res.status(500).json({ message: `filed to save tool: ${err}` })
  }
}

// ASSIGN tool to group
export const assignToolToGroup = async (req, res) => {
  const { savedToolId, groupId } = req.body
  try {
    // Find the saved tool
    const savedTool = await SavedTool.findById(savedToolId)
    if (!savedTool) {
      return res.status(404).json({ message: 'Saved tool not found' })
    }

    // Store the old group ID before updating
    const oldGroupId = savedTool.group

    // Handle case when groupId is null (remove from group)
    if (groupId === null || groupId === undefined) {
      // Set the saved tool's group to null
      await SavedTool.findByIdAndUpdate(savedToolId, { group: null })
      
      // Remove the tool from the old group's tools array (if it was in one)
      if (oldGroupId) {
        await Group.findByIdAndUpdate(oldGroupId, { $pull: { tools: savedToolId } })
      }
      
      return res.json({ message: 'Removed from group' })
    }

    // Update the saved tool's group
    await SavedTool.findByIdAndUpdate(savedToolId, { group: groupId })

    // Remove the tool from the old group's tools array (if it was in one and different from new group)
    if (oldGroupId && (oldGroupId.toString() !== groupId.toString())) {
      await Group.findByIdAndUpdate(oldGroupId, { $pull: { tools: savedToolId } })
    }

    // Add the tool to the new group's tools array (if not already there)
    const group = await Group.findById(groupId)
    if (!group) {
      return res.status(404).json({ message: 'Group not found' })
    }
    if (!group.tools.includes(savedToolId)) {
      await Group.findByIdAndUpdate(groupId, { $push: { tools: savedToolId } })
    }

    res.json({ message: 'Assigned' })
  } catch (err) {
    res.status(500).json({ message: 'Failed' })
  }
}


export const getTools = async (req, res) => {
  try {
    const { searchString } = req.query

    if (!searchString || searchString.trim() === '') {
      
      const tools = await Tool.find({})
      return res.json(tools)
    }

    
    const words = searchString.split(/\s+/)

    
    const conditions = words.map(word => ({
      $or: [
        { name: { $regex: word, $options: "i" } },
        { tags: { $regex: word, $options: "i" } },
        { category: { $regex: word, $options: "i" } },
        { specialCategory: { $regex: word, $options: "i" } },
        { specialSubCategory: { $regex: word, $options: "i" } }
      ]
    }))

    
    const tools = await Tool.find({ $and: conditions })
    res.json(tools)

  } catch (err) {
    res.status(500).json({ message: 'Server error' })
  }
}


export const getToolsBySpecialCategory = async (req, res) => {
  try {
    const { specialCategory, searchString } = req.query

    if (!specialCategory) {
      return res.status(400).json({ message: 'specialCategory parameter is required' })
    }

    let conditions = []

  
    conditions.push({ specialCategory: { $regex: `^${specialCategory}$`, $options: "i" } })

    
    if (searchString && searchString.trim() !== '') {
      const words = searchString.split(/\s+/)

      const searchConditions = words.map(word => ({
        $or: [
          { name: { $regex: word, $options: "i" } },
          { tags: { $regex: word, $options: "i" } },
          { category: { $regex: word, $options: "i" } },
          { specialCategory: { $regex: word, $options: "i" } },
          { specialSubcategory: { $regex: word, $options: "i" } }
        ]
      }))

      conditions = [...conditions, ...searchConditions]
    }

    const tools = await Tool.find({ $and: conditions })
    res.json(tools)

  } catch (err) {
    res.status(500).json({ message: 'Server error' })
  }
}

// GET single tool by name
export const getToolByName = async (req, res) => {
  try {
    const { name } = req.params

    if (!name) {
      return res.status(400).json({ message: 'Tool name is required' })
    }

    const tool = await Tool.findOne({ name: { $regex: `^${name}$`, $options: "i" } })

    if (!tool) {
      return res.status(404).json({ message: 'Tool not found' })
    }

    res.json(tool)

  } catch (err) {
    res.status(500).json({ message: 'Server error' })
  }
}


export const addTool = async (req, res) => {
  try {
    const {
      name,
      url,
      overview,
    
      logo,
      video,
      pricingPlan,
      tags,
      category,
      specialCategory,
      specialSubcategory,
      socialMediaLinks,
      features,
      pros,
      cons,
      uses,
      pricing
    } = req.body

    // Validate required fields
    if (!name || !url || !overview  || !logo || !pricingPlan ) {
      return res.status(400).json({
        message: 'Missing required fields: name, url, overview, description, logo, pricingPlan, category are required'
      })
    }

    // Check if tool with same name already exists
    const existingTool = await Tool.findOne({ name: { $regex: `^${name}$`, $options: "i" } })
    if (existingTool) {
      return res.status(400).json({ message: 'Tool with this name already exists' })
    }

    // Create new tool
    const newTool = await Tool.create({
      name,
      url,
      overview,
      
      logo,
      video,
      pricingPlan,
      tags: tags || [],
      category,
      specialCategory,
      specialSubcategory,
      socialMediaLinks: socialMediaLinks || [],
      features: features || [],
      pros: pros || [],
      cons: cons || [],
      uses: uses || [],
      pricing: pricing || []
    })

    res.status(201).json({
      message: 'Tool created successfully',
      tool: newTool
    })

  } catch (err) {
    console.error('Error creating tool:', err)
    res.status(500).json({ message: `Server error ${err}` })
  }
}

// DELETE saved tool
export const deleteSavedTool = async (req, res) => {
  try {
    await SavedTool.findByIdAndDelete(req.params.id)
    res.json({ message: 'Deleted' })
  } catch (err) {
    res.status(500).json({ message: 'Failed' })
  }
}