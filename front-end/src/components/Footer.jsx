import { HStack,VStack,Text,Icon,SimpleGrid } from "@chakra-ui/react";
import {Link} from 'react-router-dom'
import {Link as ChakraLink} from '@chakra-ui/react'
import { LuGithub } from "react-icons/lu";
import { FiLinkedin } from "react-icons/fi";
import { MdOutlineMailOutline } from "react-icons/md";


export default function Footer(){

    const links=[{text:'Home',link:"/"},{text:'Programming Tools',link:"/Coding"}]
    const connect=[{href:"https://github.com/huzaifamachinelearning/", icon:LuGithub},
        {href:"https://www.linkedin.com/in/huzaifa-gohar-03b067305/", icon:FiLinkedin},
        {href:"mailto:hafizhuzaifa444@gmail.com", icon:MdOutlineMailOutline}
    ]
    return(
        <VStack minH="40vh"bg="black" align="stretch"  justifyContent="space-between" pb="25px" mt={40} w="100%">
        <SimpleGrid  minChildWidth="400px" gap={10} pt="70px" pl="40px" align="stretch"  >
<VStack  justifySelf="left" align="left" gap={6}>
    
<Text color="white" fontWeight="bold" fontSize={25}  >AI Verse</Text>
<Text fontSize={20} color="gray.200" w="670px" > We offer a vast collection of AI tools in  wide variety of fields.</Text>


</VStack>

<VStack  gap={6} justifySelf="center" >
    <Text color="white"  fontWeight="bold" fontSize={25}>Quick Links</Text>
    <VStack gap={2} >
        {links.map((link)=>(
           <Link to={link.link} key={link.text} style={{color: '#d4d4d8',fontSize:"20px"}}>{link.text}</Link> 
        )


        )}
    </VStack>
</VStack>

<VStack  gap={6} justifySelf="center" >
  <Text color="white" fontWeight="bold" fontSize={25}>Connect</Text>
  <HStack gap="40px">
    {connect.map((connection)=>(
        <ChakraLink href={connection.href} key={connection.href} isExternal>
           <Icon as={connection.icon} boxSize={8} color="white" />
            
        </ChakraLink>
    ))}
    
    </HStack>  
</VStack>


        </SimpleGrid>
     <Text color="gray.400" ml="40px" >&copy; 2025 AI Verse. All rights reserved.</Text>   

    </VStack>
    );
}