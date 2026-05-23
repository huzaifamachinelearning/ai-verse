// import { Heading, VStack,Box,Text } from '@chakra-ui/react';
// import ToolInfo from './ToolInfo.jsx'

// export default function ToolInfoOverview({description,tags,socialMediaLinks,logo,name,pricingPlan,overview,url,image}){

// const propsForTool={tags,socialMediaLinks,logo,name,pricingPlan,overview,url,image}
//     return(
// <VStack align="flex-start">
// <ToolInfo {...propsForTool}/>
// <Box p={20}>
//   <Heading fontSize="30px" color="#030712" mb={5}>What is {name}</Heading>  
//   <Text fontSize="20px" color="#030712">{description}</Text>
// </Box>

// </VStack>

//     );
// }

import React, { useState, useEffect } from "react";
import { Box, Flex, Image, Heading, Text, Badge, Stack, VStack, Spinner, Center } from "@chakra-ui/react";
import { ToolFeatures } from "./ToolFeatures";
import { ToolPricing } from "./ToolPricing";
import { ToolProsAndCons } from "./ToolProsAndCons";
import { ToolUses } from "./ToolUses";
import ToolInfo from "./ToolInfo";
import axios from 'axios';
import { useParams } from 'react-router-dom';

export default function ToolInfoOverview({toolData, isAuthenticated, setIsAuthenticated, setUser}) {
  
  
  

  
  return (
    <VStack alignSelf="stretch">
      <Box p={5} maxW="90%" mx="auto" spaceY={8} pt={100}>
        {/* Heconsole.logader Section */}
        {console.log(toolData.socialMediaLinks)}
        <ToolInfo
          toolId={toolData._id}
          tags={toolData.tags}
          socialMediaLinks={toolData.socialMediaLinks}
          logo={toolData.logo}
          name={toolData.name}
          pricingPlan={toolData.pricingPlan}
          overview={toolData.overview}
          url={toolData.url}
          
          video={toolData.video}
          isAuthenticated={isAuthenticated}
          setIsAuthenticated={setIsAuthenticated}
          
          setUser={setUser}
        />

        {/* Features */}
        <ToolFeatures features={toolData.features} />

        {/* Pros and Cons */}
        <ToolProsAndCons pros={toolData.pros} cons={toolData.cons} />

        {/* Use Cases */}
        <ToolUses uses={toolData.uses} />

        {/* Pricing */}
        <ToolPricing pricing={toolData.pricing} />
      </Box>
    </VStack>
  );
}
