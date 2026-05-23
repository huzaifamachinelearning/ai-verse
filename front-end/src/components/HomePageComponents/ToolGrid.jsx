import { Box } from '@chakra-ui/react';
import ToolCard from './ToolCard.jsx'
import {Grid,SimpleGrid} from "@chakra-ui/react"

export default function ToolGrid({allTools}){

return(
<SimpleGrid minChildWidth="400px" gap={5} w="96%" alignSelf={{base:"center",lg:"flex-start"}} m={10} >
  
  {allTools.map((tool) => (
       <Box key={tool.name} maxW="800px"  >
         <ToolCard
        
         {...tool}
        />
        </Box>
        // columns={{sm:2,md:3,lg:3}}
      ))} 

</SimpleGrid>
);
}
