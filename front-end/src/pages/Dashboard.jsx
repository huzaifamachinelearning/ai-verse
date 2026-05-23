// src/pages/Dashboard.jsx
import {
  Box,
  Flex,
  Text,
  Avatar,
  Button,
  VStack,
  HStack,
  Separator
  
} from '@chakra-ui/react'
import { FiMail, FiCalendar } from 'react-icons/fi'

import EditProfileModal from '../components/EditProfileModal'
import { useEffect, useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'

export default function Dashboard({setIsAuthenticated, setUser,user}) {

   const [form, setForm] = useState({
    firstName: user?.name?.split(' ')[0] || '',
    lastName: user?.name?.split(' ').slice(1).join(' ') || '',
    email: user?.email || ''
  })
  const navigate = useNavigate()
  const [isOpen, setIsOpen] = useState(false)

  const onOpen = () => {
     setForm({
    firstName: user?.name?.split(' ')[0] || '',
    lastName: user?.name?.split(' ').slice(1).join(' ') || '',
    email: user?.email || ''
  });
    setIsOpen(true)
    
  }
  const onClose = () => setIsOpen(false)

  // Get user from localStorage (after login)
  // const user = JSON.parse(localStorage.getItem('user') || '{}')


  // Protect route — if no token, go back to home
  useEffect(() => {
    if (!localStorage.getItem('token')) {
      navigate('/')
    }
  }, [navigate])

  // Create initials for avatar


  function getInitials(name) {
    if (!name) return ""; // handle empty name
    const words = name.trim().split(" ").filter(word => word.length > 0); // split by space and filter empty strings
    if (words.length === 0) return ""; // handle case where all words were empty
    const initials = words.map(word => word[0]?.toUpperCase() || "").filter(initial => initial.length > 0); // first letter of each word, safely
    return initials.slice(0, 2).join(" "); // take first 2 letters only
  }

   const initials=getInitials(user?.name)

  const joinDate = user?.createdAt
    ? new Date(user.createdAt).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      })
    : 'December 3, 2025'

  return (
    <>
      

      <Box w={900} mx="auto" px={{ base: 4, md: 4 }} py={1} mt={112} >
        {/* Tabs */}
        <HStack
          spacing={10}
          mt={30}
          
          borderBottom="2px"
          borderColor="gray.200"
          align="center"
          gap={6}
          
        >
          
          <Text
            
            color="blue.600"
            borderBottom="4px"
            borderColor="blue.600"
            
            fontSize="lg"
          >
            My Account
          </Text>
          <Text as={Link} to="/my-tools" cursor="pointer" color="gray.500" fontSize="lg">My Tools</Text>
          
        </HStack>

        <Box  mb= {10} mt={1}>
          <Separator />
        </Box>

        {/* Profile Card */}
        <Box
          bg="white"
          borderRadius="2xl"
          boxShadow="lg"
          p={8}
          pb={20}
          border="1px"
          borderColor="gray.100"
        >
          <Flex
            direction={{ base: 'column', md: 'row' }}
            align="center"
            justify="space-between"
            
            gap={8}
          >
            {/* Left Side - Avatar + Info */}
            <HStack gap={6} flex={1} align="center">
              {/* <Avatar
                size="xl"
                name={initials}
                bg="blue.600"
                color="white"
                fontSize="2xl"
                fontWeight="bold"
              /> */}

        <Avatar.Root  p="48px"  
        bg="blue.600"
                color="white"
                
                fontWeight="bold">
          <Avatar.Fallback name={initials}  fontSize={25}/>
          
            </Avatar.Root>

              

              <VStack align="start" gap="8px">
                <Text fontSize="md"  color="gray.800">
                  {user?.name || 'John Doe'}
                </Text>

                <HStack color="gray.600">
                  <FiMail />
                  <Text>{user?.email || 'john.doe@example.com'}</Text>
                </HStack>

                <HStack color="gray.600">
                  <FiCalendar />
                  <Text>Joined {joinDate}</Text>
                </HStack>
              </VStack>
            </HStack>

            {/* Right Side - Edit Button */}
            <Button
              onClick={onOpen}
              colorScheme="blue"
              size="lg"
              borderRadius="full"
              px={8}
              rightIcon={<Text ml={2}>Edit Profile</Text>}
              boxShadow="md"
              _hover={{ boxShadow: 'lg' }}
            >
              Edit Profile
            </Button>
          </Flex>
        </Box>
      </Box>

      {/* Edit Profile Modal */}
      <EditProfileModal isOpen={isOpen} onClose={onClose} setIsAuthenticated={setIsAuthenticated} setUser={setUser} user={user} form={form} setForm={setForm} />
    </>
  )
}