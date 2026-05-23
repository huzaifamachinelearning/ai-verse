// src/pages/MyTools.jsx — FULLY WORKING WITH BACKEND
import { useState, useEffect } from 'react'
import {
  Box,
  Button,
  Text,
  VStack,
  HStack,
  IconButton,
  Flex,
  Heading,
  Input,
  SimpleGrid,
  Badge,
  Separator,
  Spinner,
  Center,
  Dialog,
  Portal,
  CloseButton,
  Link
} from '@chakra-ui/react'
import { FiFolderPlus, FiPlus, FiTrash2, FiExternalLink } from 'react-icons/fi'

import axios from 'axios'
import { useNavigate } from 'react-router-dom'
import { Toaster,toaster } from '../components/ui/toaster'

let scrollY=undefined
const API =  'http://localhost:5000'

export default function MyTools() {
  const navigate = useNavigate()
  const [isOpen, setIsOpen] = useState(false)
  // const [scrollPos,setScrollPos]=useState(0)

  const onOpen = () => {
    
  // scrollY=window.scrollY
    console.log("before opening dialog",window.scrollY)
  setIsOpen(true)
  }

  const onClose = () =>

    { 
      // document.activeElement?.blur(); 
    //  setTimeout(() => {
    window.scrollTo(0, 0)
    setIsOpen(false)
  // }, 10);
      
    

  }
  
  const [loading, setLoading] = useState(true)
  const [groups, setGroups] = useState({})
  const [savedTools, setSavedTools] = useState([])
  const [selectedTool, setSelectedTool] = useState(null)
  const [newGroupName, setNewGroupName] = useState('')

  const token = localStorage.getItem('token')

  // Redirect if not logged in
  useEffect(() => {
    if (!token) navigate('/')
  }, [token, navigate])

  // Load data from backend
  const loadData = async () => {
    try {
      setLoading(true)
      const res = await axios.get(`${API}/api/tools`, {
        headers: { Authorization: `Bearer ${token}` }
      })

      // Convert groups array → object { "Design": [2] tools }
      const grp = {}
      res.data.groups.forEach(group => {
        grp[group._id] = {
          id: group._id,
          name: group.name,
          savedTools: group.tools || []
        }
      })
      setGroups(grp)
      setSavedTools(res.data.savedTools || [])
    } catch (err) {
      toaster.create({ description: 'Failed to load tools', type: 'error' })
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (token) loadData()
  }, [token])

  const createGroup = async () => {
    if (!newGroupName.trim()) return
    try {
      const groupNameToCreate = newGroupName.trim()
      const res = await axios.post(`${API}/api/tools/group`,
        { name: groupNameToCreate },
        { headers: { Authorization: `Bearer ${token}` } }
      )
      const newGroupId = res.data._id
      
      // If a tool is selected, automatically add it to the newly created group
      if (selectedTool && newGroupId) {
        await axios.put(`${API}/api/tools/assign`, {
          savedToolId: selectedTool._id,
          groupId: newGroupId
        }, { headers: { Authorization: `Bearer ${token}` } })
        toaster.create({ description: `Group "${groupNameToCreate}" created and tool added!`, type: 'success' })
        onClose()
      } else {
        toaster.create({ description: `Group "${groupNameToCreate}" created!`, type: 'success' })
      }
      
      setNewGroupName('')
      loadData()
    } catch (err) {
      toaster.create({ description: 'Failed to create group', type: 'error' })
    }
  }

  const deleteGroup = async (groupId) => {
    if (!confirm('Delete this group?')) return
    try {
      await axios.delete(`${API}/api/tools/group/${groupId}`, {
        headers: { Authorization: `Bearer ${token}` }
      })
      toaster.create({ description: 'Group deleted', type: 'success' })
      loadData()
    } catch (err) {
      toaster.create({ description: 'Failed to delete', type: 'error' })
    }
  }

  const assignToolToGroup = async (groupId, groupName) => {
    try {
      await axios.put(`${API}/api/tools/assign`, {
        savedToolId: selectedTool._id,
        groupId: groupId === null ? null : groupId
      }, { headers: { Authorization: `Bearer ${token}` } })
      
      if (groupId === null) {
        toaster.create({ description: 'Moved back to Saved Tools', type: 'success' })
      } else {
        toaster.create({ description: `Added to ${groupName}`, type: 'success' })
      }
      loadData()
      onClose()
    } catch (err) {
      toaster.create({ description: 'Failed to assign', type: 'error' })
    }
  }

  const deleteSavedTool = async (toolId) => {
    if (!confirm('Remove this tool?')) return
    try {
      await axios.delete(`${API}/api/tools/tool/${toolId}`, {
        headers: { Authorization: `Bearer ${token}` }
      })
      toaster.create({ description: 'Tool removed', type: 'success' })
      loadData()
    } catch (err) {
      toaster.create({ description: 'Failed to delete', type: 'error' })
    }
  }

  if (loading) {
    return (
      <>
        
        <Center minH="80vh">
          <Spinner size="xl" color="blue.500" />
        </Center>
      </>
    )
  }

  return (
    <>
      <Toaster/>

      <Box w="80%" mx="auto" px={6} py={10} mt={100}>
        {/* Tabs */}
        <HStack  borderBottom="2px" borderColor="gray.200" pb={2} gap={8}>
          <Text color="gray.500" cursor="pointer" onClick={() => navigate('/dashboard')}>
            My Account
          </Text>
          <Text  color="blue.600" borderBottom="4px" borderColor="blue.600">
            My Tools
          </Text>
        </HStack>
        <Separator mb={10}/>


        {/* <Flex justify="space-between" align="center" mb={6}> */}
         
          {/* <Button
            
            colorScheme="blue"
            borderRadius="full"
            onClick={() => setNewGroupName('') || onOpen()}>
          <FiFolderPlus />
            New Group
          </Button> */}
        {/* </Flex> */}

       

        {/* Saved Tools Area */}
        <Box bg="white" borderRadius="xl" p={6} boxShadow="md" borderWidth="2px" mb={12} minH="200px">
          {savedTools.length == 0 ? (
            <Center py={12} color="gray.400">
              <VStack>
                <Text fontSize="lg">{Object.keys(groups).length > 0 ? "Your ungrouped tools will appear here" : "No Saved tools yet"}</Text>
                {/* <Text fontSize="sm">Save tools from the browse page to see them here</Text> */}
              </VStack>
            </Center>
          ) : (
            <VStack spacing={3} align="stretch">
               <Heading fontSize="18px" fontWeight="400">Saved Tools</Heading>
                <Text color="gray.500" fontSize="md"mb="4px" >
          Click to assign tools to Groups
        </Text>
              {savedTools.map(savedTool => (
                <Flex
                outline="dashed"
                outlineColor="blue.500"
                  key={savedTool._id}
                  bg="blue.subtle"
                  borderRadius="lg"
                  p={5}
                  align="center"
                  justify="space-between"
                  border="1px"
                  borderColor="blue.200"
                  cursor="pointer"
                  _hover={{ bg: 'blue.muted', transform: 'translateY(-2px)', transition: '0.2s' }}
                  onClick={() => {
                    setSelectedTool(savedTool)
                    onOpen()
                  }}
                >
                  <HStack>
                    <Box
                      w="10"
                      h="10"
                     bg="white"
                      borderRadius="md"
                      backgroundImage={savedTool.tool?.logo ? `url(${savedTool.tool.logo})` : undefined}
                      backgroundSize="cover"
                      backgroundPosition="center"
                    />
                    <VStack align="start" spacing={1}>
                      <Text fontWeight="500"fontSize="18px" >{savedTool.tool?.name || 'Unknown Tool'}</Text>
                      <Text fontSize="xs" color="gray.600">
                        Saved {new Date(savedTool.createdAt).toLocaleDateString()}
                      </Text>
                    </VStack>
                  </HStack>
                 
                  <HStack spacing={2}>
                    {savedTool.tool?.url && (
                      <Button
                        size="md"
                        bg="blue.600"
                        
                        rounded={18}
                        color="white"
                        borderWidth={2}
                        
                        onClick={(e) => {
                          e.stopPropagation()
                          window.open(savedTool.tool.url, '_blank', 'noopener,noreferrer')
                        }}
                      >
                       <FiExternalLink /> Visit Tool 
                      </Button>
                    )}
                    <IconButton
                      size="md"
                      colorScheme="red"
                      variant="ghost"
                      onClick={(e) => {
                        e.stopPropagation()
                        deleteSavedTool(savedTool._id)
                      }}
                    ><FiTrash2 color="red" /></IconButton>
                  </HStack>
                </Flex>
              ))}
            </VStack>
          )}
        </Box>

        {/* Groups */}
        {Object.values(groups).map(group => (
          <Box key={group.id} mb={12} borderWidth={1} borderValue="gray.500" rounded={15} boxShadow="lg" p={8}>
            <Flex justify="space-between" align="center" mb={4}>
              <Heading fontSize="18px" fontWeight="400">
                {group.name.toUpperCase()}
                &nbsp;&nbsp;&nbsp;
                <Text as="span"  fontWeight={500}  fontSize="lg" color="blue.500">(
                  {group.savedTools.length})
                </Text>
              </Heading>
              <HStack>
                
                <IconButton
                  size="md"
                  icon={<FiTrash2 />}
                  
                  variant="ghost"
                  onClick={() => deleteGroup(group.id)}
                ><FiTrash2 color="red" />
                </IconButton>
              </HStack>
            </Flex>

            <SimpleGrid columns={{ base: 1, md: 2, lg: 1 }} gap={7}>
              {group.savedTools.map(savedTool => (
                <Box
                  key={savedTool._id}
                  bg="white"
                  borderRadius="lg"
                  cursor="pointer"
                  
                  p={10}
                  // boxShadow="md"
                  outline="1px dashed gray"
                  
                  
                  
                  borderColor="blue"
                  _hover={{ boxShadow: 'lg' }}
                  onClick={() => {
                    setSelectedTool(savedTool)
                    onOpen()
                  }}
                >
                  <Flex justify="space-between" align="start" >
                    <HStack>
                      <Box
                       boxSize="12"
                        bg="white"
                        borderRadius="md"
                        bgImage={savedTool.tool?.logo ? `url(${savedTool.tool.logo})` : undefined}
                        bgSize="cover"
                        bgPosition="center"
                        flexShrink={0}
                      />
                      <VStack align="start" spacing={2}>
                        <Text fontWeight="400" fontSize="18px">{savedTool.tool?.name || 'Unknown Tool'}</Text>
                        {/* <Text fontSize="xs" color="gray.500">
                          Last used {new Date(tool.updatedAt).toLocaleDateString()}
                        </Text> */}
                      </VStack>
                    </HStack>
                    <HStack>
                      <Button
                        as="a"
                        size="md"
                        bg="blue.600"
                        rounded={18}
                        href={savedTool.tool.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => { e.stopPropagation(); }}
                      >
                        Open Tool
                        <FiExternalLink />
                      </Button>
                      <IconButton
                        size="md"
                        
                        
                        variant="ghost"
                        onClick={(e) => { 
                          e.stopPropagation()
                          deleteSavedTool(savedTool._id)}}
                      ><FiTrash2 color="red" /></IconButton>
                    </HStack>
                  </Flex>
                </Box>
              ))}
            </SimpleGrid>

            {group.savedTools.length === 0 && (
              <Center py={8} color="gray.400">
                No tools in this group yet
              </Center>
            )}
          </Box>
        ))}
      </Box>

      {/* Dialog: Create Category OR Assign Tool */}
      <Dialog.Root lazyMount open={isOpen} onOpenChange={(e) => !e.open && onClose()}>
        <Portal>
          <Dialog.Backdrop />
          <Dialog.Positioner >
            <Dialog.Content>
              <Dialog.Header>
                <Dialog.Title>
                  {selectedTool 
                    ? (() => {
                        const currentGroupId = Object.values(groups).find(group => 
                          group.savedTools.some(tool => tool._id === selectedTool._id)
                        )?.id
                        return currentGroupId 
                          ? `Move "${selectedTool.tool?.name || 'Unknown Tool'}" to...`
                          : `Save "${selectedTool.tool?.name || 'Unknown Tool'}" to...`
                      })()
                    : 'Create New Group'
                  }
                </Dialog.Title>
              </Dialog.Header>

              <Dialog.Body>
                {selectedTool ? (
                  <VStack spacing={3}>
                    {/* Check if tool is currently in a group */}
                    {(() => {
                      const currentGroupId = Object.values(groups).find(group => 
                        group.savedTools.some(tool => tool._id === selectedTool._id)
                      )?.id
                      
                      return (
                        <>
                          {/* Show option to move back to Saved Tools if tool is in a group */}
                          {currentGroupId && (
                            <>
                              <Button
                                w="full"
                                variant="outline"
                                colorScheme="blue"
                                onClick={() => {
                                  assignToolToGroup(null, 'Saved Tools')
                                }}
                              >
                                Move back to Saved Tools
                              </Button>
                              <Separator />
                            </>
                          )}
                          
                          {/* Show groups to move to (excluding current group) */}
                          {Object.values(groups)
                            .filter(group => group.id !== currentGroupId)
                            .map(group => (
                              <Button
                                key={group.id}
                                w="full"
                                variant="outline"
                                justifyContent="space-between"
                                onClick={() => {
                                  assignToolToGroup(group.id, group.name)
                                }}
                              >
                                {group.name}
                                <Badge>{group.savedTools.length}</Badge>
                              </Button>
                            ))}
                          <Separator />
                          <Input
                            placeholder="create new group..."
                            value={newGroupName}
                            onChange={(e) => setNewGroupName(e.target.value)}
                          />
                        </>
                      )
                    })()}
                  </VStack>
                ) : (
                  <Input
                    placeholder="Group name"
                    value={newGroupName}
                    onChange={(e) => setNewGroupName(e.target.value)}
                    autoFocus
                  />
                )}
              </Dialog.Body>

              <Dialog.Footer>
                <Dialog.ActionTrigger asChild>
                  <Button variant="ghost" mr={3} onClick={onClose}>
                    Cancel
                  </Button>
                </Dialog.ActionTrigger>
                <Button
                  colorScheme="blue"
                  onClick={createGroup}
                  isDisabled={!newGroupName.trim()}
                >
                  {selectedTool ? 'Create & Add' : 'Create Group'}
                </Button>
              </Dialog.Footer>

              <Dialog.CloseTrigger asChild>
                <CloseButton size="sm" />
              </Dialog.CloseTrigger>
            </Dialog.Content>
          </Dialog.Positioner>
        </Portal>
      </Dialog.Root>
      
    </>
  )
}