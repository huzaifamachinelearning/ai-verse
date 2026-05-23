import { VStack,Text,Flex } from "@chakra-ui/react";
import FilterBar from "../components/HomePageComponents/FilterBar";
import SearchBar from "../components/HomePageComponents/SearchBar";
import ToolGrid from "../components/HomePageComponents/ToolGrid";
import {useState,useEffect,useMemo} from 'react'
import axios from 'axios'

const API = import.meta.env.VITE_API_URL || 'http://localhost:5000'


export default function HomePage(){
    
const [data,setData]=useState([])
const [selectedSortOption,setSelectedSortOption]=useState({value:"All Times",label:"All Times"});

const [selectedCategoryOption,setSelectedCategoryOption]=useState({value:"All Categories",label:"All Categories"});

const [selectedPricingOption,setSelectedPricingOption]=useState({value:"All Pricing",label:"All Pricing"});

const [searchTerm,setSearchTerm]=useState('')
const [searchIndicator,setSearchIndicator]=useState(true)
const [isInitialized, setIsInitialized] = useState(false)

const handleClick=()=>{
  
  setSearchIndicator((state)=>!state)
  console.log('i set the search indicator!')
}

// On mount: check if we're coming back via browser back/forward using History API
useEffect(() => {
    const state = window.history.state
    
    // If history state exists, we navigated back using browser navigation
    if (state && state.homePageState) {
        setSelectedSortOption(state.homePageState.selectedSortOption || {value:"All Times",label:"All Times"})
        setSelectedCategoryOption(state.homePageState.selectedCategoryOption || {value:"All Categories",label:"All Categories"})
        setSelectedPricingOption(state.homePageState.selectedPricingOption || {value:"All Pricing",label:"All Pricing"})
        setSearchTerm(state.homePageState.searchTerm || '')
        setSearchIndicator(state.homePageState.searchIndicator ?? true)
    }
    
    // Mark as initialized so we don't restore again
    setIsInitialized(true)
}, [])

// Whenever filters/search change, push new history state so it persists when navigated back
useEffect(() => {
    if (!isInitialized) return
    
    window.history.replaceState(
        { 
            homePageState: { 
                selectedSortOption, 
                selectedCategoryOption, 
                selectedPricingOption, 
                searchTerm,
                searchIndicator
            } 
        },
        '',
        window.location.href
    )
}, [selectedSortOption, selectedCategoryOption, selectedPricingOption,  searchTerm, searchIndicator, isInitialized])


useEffect(()=>{

  const getData=async ()=>{
    
    try{
       let url=undefined

      if(searchTerm==""){
        url=`${API}/api/tools/all`
      }
      else{
        url=`${API}/api/tools/all?searchString=${searchTerm}`
      }
      const response=await axios.get(url)
      setData(response.data)
    }
    catch(err){
      console.log(err)
    }
  }
  getData();
},[searchIndicator])

const sortedFilteredData=useMemo(()=>{
     let copy=[...data]

     copy=copy.filter((tool)=>tool?.specialCategory?.toLowerCase()!="programming")

     if (selectedSortOption.value=="Newly Added"){
    copy.sort((a,b)=>(new Date(b.createdAt)-new Date(a.createdAt)))
    copy=copy.slice(0,3)
    }
    if(selectedCategoryOption.value!="All Categories"){
     copy=copy.filter((tool)=>tool.category.toLowerCase()==selectedCategoryOption.value.toLowerCase())
     }
     if(selectedPricingOption.value!="All Pricing"){
     copy=copy.filter((tool)=>tool.pricingPlan.toLowerCase()==selectedPricingOption.value.toLowerCase())
     }
     
     

return copy




    
},[data,selectedSortOption ,selectedPricingOption,selectedCategoryOption])
   







    return(
<VStack align="center" justify="space-between" mt={240} p={6}>
<Text color="blue.700" fontSize="35px" fontWeight="500" >Discover the Perfect AI Tool for Every Task</Text>
<Text color="gray.700" fontSize="22px" mt="23px" mb="30px">"The best way to predict the future is to invent it with the right tools"</Text>
<SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} handleClick={handleClick}/>
<Text alignSelf="flex-start" fontSize="30px" color="blue.800" fontWeight="500" mt="8%">Explore AI Tools</Text>
<FilterBar 
selectedSortOption={selectedSortOption}
selectedCategoryOption={selectedCategoryOption}
selectedPricingOption={selectedPricingOption}
setSelectedSortOption={setSelectedSortOption}
setSelectedCategoryOption={setSelectedCategoryOption}
setSelectedPricingOption={setSelectedPricingOption}


/>
{sortedFilteredData.length!=0?(<ToolGrid allTools={sortedFilteredData} />):(
                <Flex direction="column" w="100%" h="20vh" justifyContent="center" align="center">
                    <Text fontSize={25}>Not Tools found matching your criteria</Text>
                    <Text fontSize={20} color="gray.600">Try adjusitng your filter or search query</Text>
                </Flex>
            )}

</VStack>

    );
}