import { HStack ,Box} from "@chakra-ui/react";
import Filter from "./Filter";


export default function FilterBar({
  selectedSortOption,
  selectedCategoryOption,
  selectedPricingOption,
  setSelectedSortOption,
  setSelectedCategoryOption,
  setSelectedPricingOption
})
{

    const optionsForSorting=[
       {value:"Newly Added",label:"Newly Added"},
       {value:"All Times",label:"All Times"}
    ]
    const optionsForCategory=[
        
       {value:"All Categories",label:"All Categories"},
       {value:"text generators",label:"text generators"},
       {value:"video tools",label:"video tools"},
       {value:"image tools",label:"image tools"},
       
    ]

     const optionsForPricing=[
        {value:"All Pricing",label:"All Pricing"} ,
        
       {value:"Free",label:"Free"},
       {value:"Freemium",label:"Freemium"},
       {value:"Free Trial",label:"Free Trial"},
       {value:"Paid",label:"Paid"},
       {value:"Contact For Pricing",label:"Contact For Pricing"} ,
        
    ]
    return(
<HStack  gap="20px"   w="100%" justifyContent="flex-end" >
<Box >
    <Filter options={optionsForSorting} selectedOption={selectedSortOption} handleChange={setSelectedSortOption}/>
    </Box>
<Box >
    <Filter options={optionsForCategory} selectedOption={selectedCategoryOption} handleChange={setSelectedCategoryOption}/>
    </Box>
<Box >
    <Filter options={optionsForPricing} selectedOption={selectedPricingOption} handleChange={setSelectedPricingOption}/>
    </Box>




</HStack>

    );
}