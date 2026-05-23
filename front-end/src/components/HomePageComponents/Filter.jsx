import { HStack } from '@chakra-ui/react';
import Select from 'react-select'
import {useState,components}from 'react'
import { FaCheck } from "react-icons/fa";


export default function Filter({options,selectedOption,handleChange}){

    
    


    return(

<Select

  options={options}
    value={selectedOption}

    onChange={(option)=>handleChange(option)}
     
    styles={{
        control:(provided,state)=>({
            ...provided,
            
            
            borderWidth:"2px",
            borderColor:"#3B82F6",
            borderRadius:"8px",
            padding:"10px",
            fontSize:"20px",
            backgroundColor:"white",
            "&:hover":{
                borderColor:"#3B82F6"
                
                
            }

        }
        ),
        
        
        input:(base)=>({
            ...base,
            fontSize:"16px",
            caretColor:"transparent"
        }),
        
        option:(provided,state)=>({
            ...provided,
            fontSize:"20px"
        }),
        
        singleValue:(provided)=>({
            ...provided,
            fontSize:"20px"
        }),
        indicatorSeparator:(provided)=>({
          ...provided,
          display:'none'  
        }),


    }}

    
    
    
    >
        
  
</Select>




    );

}