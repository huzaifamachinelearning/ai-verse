import { Flex, Image,VStack,HStack, Icon,Link, Button,Heading,Text,Popover, Box } from "@chakra-ui/react";
// import logo from '../../assets/chatgptLogo.jpg'

import { MdVerified } from "react-icons/md";
import { LuInfo } from "react-icons/lu";
import {Tooltip} from "../ui/tooltip.jsx"
import { FaYoutube } from "react-icons/fa";
import { RiTwitterXFill } from "react-icons/ri";
import { IoLogoLinkedin } from "react-icons/io";
import { FaGithub } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaTiktok } from "react-icons/fa";
import {v4 as uuidv4} from 'uuid'
import { FaRegBookmark } from "react-icons/fa6";
import { TbExternalLink } from "react-icons/tb";
import {map} from 'lodash'
import { useState } from 'react'
import axios from 'axios'
import AuthModals from '../AuthModals.jsx'
import {  Toaster,toaster } from '../ui/toaster'
import { FaPlayCircle } from "react-icons/fa";
import YouTubeVideoId from 'youtube-video-id'




export default function ToolInfo({tags,socialMediaLinks,logo,name,pricingPlan,overview,url,video,toolId,isAuthenticated,setIsAuthenticated,setUser}){
    const [isOpen, setIsOpen] = useState(false)
    const [modalType, setModalType] = useState('signup')
    const [isVideoPlaying, setIsVideoPlaying] = useState(false)

    const onOpen = () => setIsOpen(true)
    const onClose = () => {setIsOpen(false)}
        
    
    const [isBookmarkLoading, setIsBookmarkLoading] = useState(false)

    // Extract YouTube video ID from URL
    // const getYouTubeVideoId = (url) => {
    //     if (!url) return null
    //     const regExp = /^.*((youtu.be\/)|(v\/)|(\/u\/\w\/)|(embed\/)|(watch\?))\??v?=?([^#&?]*).*/
    //     const match = url.match(regExp)
    //     return (match && match[7].length === 11) ? match[7] : null
    // }
console.log(YouTubeVideoId(video),"youtube vido id")
    const videoId = video ? YouTubeVideoId(video) : null
    const thumbnailUrl = videoId ? `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg` : null
    const embedUrl = videoId ? `https://www.youtube.com/embed/${videoId}?autoplay=1` : null

    // Check if user is authenticated
    

    const handleBookmarkClick = async () => {
        if (!isAuthenticated) {
            setModalType('signup')
            onOpen()
            return
        }

        // User is authenticated, make API request
        setIsBookmarkLoading(true)
        try {
            const response = await axios.post(`http://localhost:5000/api/tools/save`, {
                toolId: toolId
            }, {
                headers: {
                    'Authorization': `Bearer ${localStorage.getItem('token')}`
                }
            })

            toaster.create({
              
                description: 'Tool bookmarked!',
                type: 'success',
            })
        } catch (error) {
            toaster.create({
                description: error.response?.data?.message || 'Failed to bookmark tool',
                type: 'error',
                isClosable: true,
            })
        } finally {
            setIsBookmarkLoading(false)
        }
    }

    const switchToLogin = () => {
        setModalType('login')
    }

    // const tags=["AI Chatbots","Research","AI Agents"]
    // const links=[{icon:FaYoutube,address:"https://www.youtube.com/OpenAI"},
    //     {icon:RiTwitterXFill,address:"https://x.com/OpenAI"},
    //     {icon:IoLogoLinkedin,address:"https://www.linkedin.com/company/openai/"},
    //     {icon: FaGithub,address:"https://github.com/openai"}
    const icons={
       youtube:FaYoutube,
        github:FaGithub,
        instagram:FaInstagram,
        linkedin:IoLogoLinkedin,
        twitterx:RiTwitterXFill,
        tiktok:FaTiktok

    }
    
let links = [];

const socialLinks = socialMediaLinks ||[];
console.log(socialMediaLinks,"socialMediaLinks here")


if (socialLinks.length != 0) {
  links = socialLinks
    .filter((link) => {
     const [[key,value]] =Object.entries(link)
      return value&&icons[key]
    }) 
    .map((link) => {
    const [[key,value]] =Object.entries(link)
      
      return {
      icon: icons[key],
      address: value
    }

  });

}
console.log(links)

    return(
        
 <HStack mt={20} justify="space-between" alignSelf="stretch" p={6} gap={250} >
<VStack align="flex-start" gap="50px">
  <VStack align="flex-start">
<HStack align="flex-start" gap={6}>
<Image
src={logo}
 boxSize="68px"
objectFit="contain"
 mb={5}
borderRadius="2xl" 
/>
<VStack align="flex-start">
<Heading fontSize="2.5rem" as="h1" color="#273653">
               {name}
</Heading> 
<HStack color="#49ADFF" fontSize="14px" align="center" gap={1}>
<Icon  fontSize="14px" >
   < MdVerified/> 
</Icon>
<Text fontSize="14px" >Verified</Text>
<Popover.Root>
    <Popover.Trigger>
    <Icon cursor="pointer" fontSize="14px"><LuInfo/></Icon>
    </Popover.Trigger>
    <Popover.Positioner>
        <Popover.Content>

            <Popover.Body>
            This tool's features and capabilities have been verified by our Editorial Team.
            </Popover.Body>

        </Popover.Content>
    </Popover.Positioner>
</Popover.Root>



</HStack>

</VStack>

</HStack>
<Text fontSize="1.4rem" color="#64748B" maxW="800px">{overview}</Text>
</VStack>  
<VStack align="flex-start" >
<Text fontWeight="semibold" fontSize="16px" color="#1E293B">AI Categories: <span style={{color:"#006DC7",fontWeight:"400"}} as="span">{tags.join(", ")}</span> </Text>


<Text fontWeight="semibold" fontSize="16px" color="#1E293B" >Pricing Model: <span  style={{fontWeight:"400"}}>{pricingPlan}</span></Text>
{links.length!=0 &&(
<HStack gap={3}>
    {console.log("in links")}
    <Text fontWeight="semibold" fontSize="16px" color="#1E293B">Follow: </Text>
    {links.map((link)=>{
      console.log("in link looping")
      return(

       <Link href={link.address} key={uuidv4()} target="blank">
      <Icon as={link.icon} color="#49ADFF" fontSize="20px"></Icon>
       </Link>

    )})}
  

</HStack>
)
}



</VStack>

<HStack gap={5}>
    <Button py="8px" px="32px" fontSize="18px" fontWeight="md" color="#49ADFF"
     bg="transparent" borderWidth="1px" borderColor="blue.400" borderRadius="0.5rem"
     _hover={{backgroundColor:"rgb(5,143,255)", color:"white" ,textDecoration:"none"}}
     onClick={handleBookmarkClick}
     isLoading={isBookmarkLoading}
     loadingText="Bookmarking..."
     >
        <Icon>
<FaRegBookmark/>
        </Icon>
        BookMark
    </Button>

 <Button as={Link} target="blank"
 py="8px" px="32px" fontSize="18px" fontWeight="md" color="white" href={url}
     bg="#49ADFF" borderWidth="1px" borderColor="blue.400" borderRadius="0.5rem"
     _hover={{backgroundColor:"rgb(5,143,255)",textDecoration:"none"}}  >
       Visit Site <Icon fontSize={10}>
<TbExternalLink/>
        </Icon>
        
    </Button>
</HStack>


</VStack>



{video && videoId ? (
  <Box
   h="auto" 
    w={900}
   
    borderRadius="18px"
    
    boxShadow="lg"
    position="relative"
    overflow="hidden"
    cursor="pointer"
    onClick={() => setIsVideoPlaying(true)}
  >
    {!isVideoPlaying ? (
      <>
        <Image
          src={thumbnailUrl}
          w="100%"
          h="100%"
          objectFit="cover"
        />
        <Box
          position="absolute"
          top="50%"
          left="50%"
          transform="translate(-50%, -50%)"
          bg="rgba(0, 0, 0, 0.7)"
          borderRadius="50%"
          p={4}
          transition="all 0.3s"
          _hover={{ bg: "rgba(0, 0, 0, 0.8)", transform: "translate(-50%, -50%) scale(1.1)" }}
        >
          <Icon as={FaPlayCircle} color="white" fontSize="64px" />
        </Box>
      </>
    ) : (
      <Box
        as="iframe"
        src={embedUrl}
        w="100%"
        h={500}
        
        
        allow="autoplay; encrypted-media; picture-in-picture"
        allowFullScreen
      />
    )}
  </Box>
) : (
  <Box
    h="308px"
    borderRadius="18px"
    mr={100}
    boxShadow="lg"
   
  >
 <Text >Video not available</Text>
  </Box>
)}


 <AuthModals
    type={modalType}
    isOpen={isOpen}
    onClose={onClose}
    onSwitchToLogin={switchToLogin}
    setIsAuthenticated={setIsAuthenticated}
    setUser={setUser}
 />
 <Toaster/>
  </HStack>

    );
}