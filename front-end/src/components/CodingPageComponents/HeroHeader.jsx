import { Flex, HStack, Tag, VStack,Input,InputGroup, Button, Text, Box } from "@chakra-ui/react";
import { IoIosSearch } from "react-icons/io";
import HeroSection from "./HeroSection";

import { useState } from "react";

export default function HeroHeader({categories,searchTerm,setSearchTerm,selectedTag,setSelectedTag,noOfTools}){
    

    return (
 <VStack gap={10} borderWidth="3px" pb={8} w="100vw" h="80%" >
<HeroSection categories={categories.length} noOfTools={noOfTools} />
<VStack w="70%" gap={5} >
<InputGroup startElement={<IoIosSearch/>} startElementProps={{fontSize:"35px",color:"gray.400"}} w="100%" >
    
    <Input
    
    type="text"
     value={searchTerm}
    fontSize="20px"
    w="100%"
    size="2xl"
    h="70px"
   
    
    bg="white"
    placeholder='Search for AI Coding tools'
    _placeholder={{
    color: "gray.250",
    fontSize: "20px",
          
  }}
  borderWidth="1px"
  borderColor="gray.300"
  borderRadius="14px"
  boxShadow="none"

  _focus={{
   

borderColor:"blue.400",
borderWidth:"1px",
boxShadow:"none"


  }}
    onChange={(e)=>{setSearchTerm(e.target.value)}}
    
    />
    
   
    
    </InputGroup>
    <HStack alignSelf="flex-start" wrap="wrap">
    {categories.map((category)=>(
      <Box
         as="button"       
        key={category}
       
        borderRadius="25px"
        
       px="0px"
       py="0px"
        
        
        
        // {selectedTag==category?'white':"#334155"}
        
        onClick={()=>{setSelectedTag(category)}}
        
        
        
       
        
      >
        <Tag.Root
          borderRadius="25px"
          px="12px"
          py="9px"
          w="100%"
          h="100%"
          


          bg={selectedTag==category?"blue.600":"F1F5F9"}
          _hover={ selectedTag!=category?{backgroundColor:"#E2E8F0"}:{backgroundColor:"blue.600"}}
          color={selectedTag==category?"white":"#334155"}
          fontSize="25px"
          fontWeight="400"
          p={2}
        >
          <Tag.Label  fontSize="25px"
          fontWeight="400"   p={2}>{category} </Tag.Label>
        </Tag.Root>
      </Box>
    
    ))}
    </HStack>
    </VStack>

    </VStack>   


    );
}

