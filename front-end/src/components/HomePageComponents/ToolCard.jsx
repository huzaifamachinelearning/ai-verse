import { Card, IconButton, Spacer, Heading, Flex, Text, Button, Image, Box, Tag } from "@chakra-ui/react";
import {Link as RouterLink} from 'react-router-dom'
import { IoMdBookmark } from "react-icons/io";
import { RiExternalLinkLine } from "react-icons/ri";
import {useParams} from 'react-router-dom'



function ToolCard({name,pricingPlan,url,overview,logo,category,specialCategory,specialSubcategory}){
     const toolPageLink=`/tool/${encodeURIComponent(name)}`
    return(
        <>
        <Card.Root  boxShadow="lg" borderRadius={20}   
        transition="all 0.4s ease"
        _hover={{borderColor:"blue.500"}}
      
       
        width="100%"
        h="100%"
        
        size="lg"
        >
           <Card.Header >
            <Image
            src={logo}
            boxSize="73px"
            objectFit="contain"
            mb={5}
            borderRadius="xl"
            />
            <RouterLink  to={toolPageLink}     >
            <Heading fontSize="1.75rem" as="h1">
             {name}
            </Heading>
            </RouterLink>
           </Card.Header>
           <Card.Body>
             <Flex  mb={13} align="center" >
            <Text fontSize="2xl" textTransform="capitalize" >{pricingPlan}</Text>
            <Spacer/>
          
            </Flex>

            <Text color="gray.500" fontSize="lg" mb="25px" lineClamp="2" >{overview}</Text>
            <Flex gap={6} mt="lg" >
            <Tag.Root colorPalette="blue" size="lg" borderRadius="xl">
             <Tag.Label ><Text textTransform="capitalize">{category?category:specialSubcategory}</Text></Tag.Label>
            </Tag.Root>

             <Tag.Root colorPalette={pricingPlan=="free"?"green":"red"} size="lg" borderRadius="xl">
             <Tag.Label textTransform="capitalize">{pricingPlan}</Tag.Label>
            </Tag.Root>
            </Flex>
            
                
            
           </Card.Body>
           <Card.Footer align="center" >
            <Spacer/>
            
            <Button 
            as="a"
            href={url}
            target="blank"
             
             borderColor="blue.500"
             color="#2F6DAA"
             
             variant="outline"
             _hover={{bg:"blue.500", color:"white"}}
             p={2}
             fontSize="lg"
             
             
             >
                <RiExternalLinkLine />
              Visit  
            </Button>

           </Card.Footer>
        </Card.Root>

 
        </>

      
    );
}
export default ToolCard