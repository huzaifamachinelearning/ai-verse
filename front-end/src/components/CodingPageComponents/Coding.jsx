import { Box, Flex, Text, VStack } from "@chakra-ui/react";
import axios from 'axios'
import ToolGrid from "../HomePageComponents/ToolGrid";
import { useEffect,useState,useMemo } from "react";
import HeroHeader from "./HeroHeader";

const API = import.meta.env.VITE_API_URL || 'http://localhost:5000'
export default function Coding(){
    const [data,setData]=useState([])
    const [searchTerm,setSearchTerm]=useState('')
    const [searchIndicator,setSearchIndicator]=useState(true)
    const [selectedTag,setSelectedTag]=useState('All Tools')
    const [noOfTools,setNoOfTools]=useState(0)
    const [isInitialized, setIsInitialized] = useState(false)
    
    const handleKeyDown=(e)=>{
        if (e.key=="Enter"){
  
  setSearchIndicator((state)=>!state)
  console.log('i set the search indicator!')
        }
}

// On mount: check if we're coming back via browser back/forward using History API
useEffect(() => {
    const state = window.history.state
    
    // If history state exists, we navigated back using browser navigation
    if (state && state.codingPageState) {
        setSearchTerm(state.codingPageState.searchTerm || '')
        setSelectedTag(state.codingPageState.selectedTag || 'All Tools')
    }
    
    // Mark as initialized so we don't restore again
    setIsInitialized(true)
}, [])

// Whenever search/filter changes, push new history state so it persists when navigated back
useEffect(() => {
    if (!isInitialized) return
    
    window.history.replaceState(
        { codingPageState: { searchTerm, selectedTag } },
        '',
        window.location.href
    )
}, [searchTerm, selectedTag, isInitialized])

useEffect(()=>{
const url=`${API}/api/tools/category?specialCategory=programming`
axios.get(url).then(res=>setNoOfTools(res.data.length)).catch(err=>console.log(err))
},[])


    useEffect(()=>{

  
    
    const delay=setTimeout(()=>{
 let url=undefined

      if(searchTerm==""){
        url=`${API}/api/tools/category?specialCategory=programming`
      }
      else{
        url=`${API}/api/tools/category?specialCategory=programming&searchString=${searchTerm}`
      }
      
     axios.get(url).then(res=>setData(res.data)).catch(err=>console.log(err))
    },300)
    return ()=>clearTimeout(delay)
      
},[searchTerm])


   const categories=["All Tools","code assistant","low code","sql"]
   

   const filteredData=useMemo(()=>{
        let copy=[...data]
        
        if(selectedTag=="All Tools"){
            return copy
        }
        copy=copy.filter((tool)=>tool.specialSubcategory.toLowerCase()==selectedTag.toLowerCase())  
              return copy
            
 },[data,selectedTag] )
        
  
   
   
       
   

    return(

        <VStack align="stretch" gap={50} w="100vw" >
            <HeroHeader categories={categories} searchTerm={searchTerm} setSearchTerm={setSearchTerm} 
            selectedTag={selectedTag} setSelectedTag={setSelectedTag} noOfTools={noOfTools}
            
            />
            {Array.isArray(filteredData) && filteredData.length > 0 ? (
               <Flex minH="10vh" align="stretch"><ToolGrid allTools={filteredData} /></Flex> 
            ) : (
                <Flex direction="column" w="100%" h="20vh" justifyContent="center" align="center">
                    <Text fontSize={25}>Not Tools found matching your criteria</Text>
                    <Text fontSize={20} color="gray.600">Try adjusitng your filter or search query</Text>
                </Flex>
            )}
        </VStack>
    );
}