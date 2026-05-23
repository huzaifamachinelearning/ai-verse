import {InputGroup,Input, HStack,Button} from '@chakra-ui/react'
import { IoIosSearch } from "react-icons/io";
import { useState } from 'react'

export default function SearchBar({searchTerm,setSearchTerm,handleClick}){
    

    return(
        <HStack gap="10px" justifyContent="flex-start" w={{ base:"500px",sm:"500px",md:"500px",lg:"45%",xl:"40%"}}>
        <InputGroup startElement={<IoIosSearch/>} startElementProps={{fontSize:"35px",color:"gray.400"}} w="100%" >

    
    <Input
    
    type="text"
    value={searchTerm}
    fontSize="20px"
    w="100%"
    size="2xl"
    h="70px"
   
    
    bg="gray.100"
    placeholder='Search for AI tools'
    _placeholder={{
    color: "gray.250",
    fontSize: "20px",
          
  }}
  borderWidth="1px"
  borderColor="blue.400"
  borderRadius="14px"
  boxShadow="none"

  _focus={{
   

borderColor:"blue.500",
borderWidth:"4px",
boxShadow:"none"


  }}
    onChange={(e)=>{setSearchTerm(e.target.value)}}
    />
    
   
    
    </InputGroup>

    <Button
    p={3}
    bg="blue.600"
    
    w="150px"
    h="70px"
    color="white"
    fontSize={22}
    borderRadius="12px"
    onClick={handleClick}
    
    >Search</Button>
    </HStack>

    );
    
    
}