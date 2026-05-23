import { Flex, Image, Link,Heading,Menu,Button,Avatar, IconButton } from "@chakra-ui/react";
import {Link as RouterLink} from "react-router-dom"
import { useNavigate } from "react-router-dom";
import {useLocation} from 'react-router-dom'
import { useState } from "react";
import { map } from "lodash";
import { v4 as uuidv4 } from "uuid"; // yarn add uuid
import { FiLogOut } from "react-icons/fi";
import AuthModals from "./AuthModals.jsx"; 
// import LogoImage from "../assets/image1.jpg"; // add your logo in assets folder first 
 
export default function Header({header,isAuthenticated,setIsAuthenticated,user,setUser})  {
  const navigate=useNavigate()
  const location=useLocation()
  
  const [isOpen, setIsOpen] = useState(false)
  const [modalType, setModalType] = useState('signup')

  const onOpen = () => setIsOpen(true)
  const onClose = () => {setIsOpen(false)}

  // Check if user is authenticated
  
  function getInitials(name) {
    if (!name) return ""; // handle empty name
    const words = name.trim().split(" ").filter(word => word.length > 0); // split by space and filter empty strings
    if (words.length === 0) return ""; // handle case where all words were empty
    const initials = words.map(word => word[0]?.toUpperCase() || "").filter(initial => initial.length > 0); // first letter of each word, safely
    return initials.slice(0, 2).join(" "); // take first 2 letters only
  }
  let initials=undefined
  if (user && user.name){
   initials=getInitials(user.name)
  }

  const openSignupModal = () => {
    setModalType('signup')
    onOpen()
  }

  const switchToLogin = () => {
    setModalType('login')
  }

  const handleLogout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    setIsAuthenticated(false)
    setUser({})
    if (location.pathname=="/dashboard" || location.pathname=="/my-tools")
    navigate('/')
  }

  const MenuItems = [ 
     { 
      label: "Home", 
      link: "/", 
    },
    { 
      label: "Programming Tools", 
      link: "/Coding", 
    }
 
    // { 
    //   label: "Experience", 
    //   link: "/Experience", 
    // }, 
    // { 
    //   label: "Projects", 
    //   link: "/Projects", 
    // }, 
    // {
    //     label:"Contact",
    //     link:"/Contact"
    // }
   
  ]; 

  let specificProps={}
  
  if (header=="coding"){
    specificProps={
      // bgGradient:"linear(to-r, blue.600, blue.500, cyan.500"
      bgGradient:"to-r", gradientFrom:"blue.600", gradientVia:"blue.500" ,gradientTo:"cyan.500"  
     }  

  }
  else if(header=="home"){
    specificProps={bg:"blue.600", boxShadow:"xs"}
  }
 
  return ( 
    <Flex 
      height="100px"
      position="fixed"
       color="white"
      top={0}
      zIndex={10}
      {...specificProps}
    
      
      alignItems="center" 
      px={{ 
        base: "18px", 
        sm: "36px", 
        md: "48px", 
        lg: "56px", 
        xl: "72px", 
        "2xl": "96px", 
      }} 
       
      justifyContent="space-between" 
     
      width="100%" 
    > 
      {/* <Image 
        src={LogoImage} 
        alt={"logo text"} 
        my="4px"
        width={{ 
          base: "40px", 
          sm: "48px", 
          md: "56px", 
          lg: "64px", 
          xl: "120px", 
          "2xl": "120px", 
        }
      }
      borderRadius="50%" 
      ></Image>  */}
      <Flex gap={4} align="center">
        {isAuthenticated && (
          <IconButton
            aria-label="Logout"
          
            size="md"
            variant="ghost"
            color="white"
            onClick={handleLogout}
            _hover={{ bg: "whiteAlpha.200" }}
          > <FiLogOut /></IconButton>
        )}
        <Heading
          my={2}
          fontSize={25}
        >AI Verse</Heading>
      </Flex>
      <Flex gap={4} align="center"> 
        {map(MenuItems, (nav) => { 
          return ( 
            <RouterLink
              key={uuidv4()} 
              fontFamily="roboto" 
              fontWeight="500"
              color="white"
              fontSize={25} 
              _hover={{ color: "white", textDecorationColor:"white" }} 
              _focus={{outline:"none"}}
              to={nav?.link || "#"} 
            > 
              {nav?.label} 
 </RouterLink> 
 
          ); 
        })} 

            {isAuthenticated ? (
              <RouterLink to="/dashboard">
                {/* <Avatar size="lg" bg="white" color="blue.500" name={user?.name || "User"} /> */}
                <Avatar.Root size="lg" bg="white" color="blue.500">
               <Avatar.Fallback name={initials || "User"} />
              
                </Avatar.Root>
                
              </RouterLink>
            ) : (
              <Button
                bg="white"
                variant="outline"
                size="lg"
                borderRadius="full"
                onClick={openSignupModal}
                
              >
                Sign Up
              </Button>
            )}

      </Flex>

      <AuthModals
        type={modalType}
        isOpen={isOpen}
        onClose={onClose}
        onSwitchToLogin={switchToLogin}
        setIsAuthenticated={setIsAuthenticated}
        setUser={setUser}
      />
    </Flex>
  );
};
