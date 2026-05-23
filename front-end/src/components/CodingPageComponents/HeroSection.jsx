import { Box, Flex, HStack, Icon, Stat, Text, VStack } from "@chakra-ui/react";

import { IoCodeSlash } from "react-icons/io5";

import { HiSparkles } from "react-icons/hi2";




export default function HeroSection({categories,noOfTools}){

return(
<Flex direction="column"
      justifyContent="center"
      gap="40px"
      alignItems="center"
      color="white"
      w="100vw"
      p={10}
      


      bgGradient="to-r" gradientFrom="blue.600" gradientVia="blue.500" gradientTo="cyan.500"    h={{base:"80%",lg:"80%"}}>
   

<HStack gap={3}>
<Icon color="white"  fontSize="50px">  <IoCodeSlash/></Icon>

<Icon color="white" fontSize="50px">  <HiSparkles/></Icon>


    </HStack>
<Text fontSize={21} as="h2">AI Coding and Programming Tools</Text>

<Text fontSize={24} textAlign="center" maxW="900px">Discover the most powerful AI assistants to supercharge your development workflow. 
    From code completion to bug detection, 
    find the perfect tools to code smarter and faster.</Text>
<HStack justifyContent="space-between" w={{sm:"80%",lg:"30%"}} align="center">
<Stat.Root  >
        <Stat.ValueText fontSize="40px" mx="auto">
            {noOfTools}
        </Stat.ValueText>
        <Stat.Label color="blue.200" mx="auto" fontSize="21px" mt={4}>
            Tools Listed
        </Stat.Label >
    </Stat.Root>

    <Stat.Root >
        <Stat.ValueText fontSize="40px" mx="auto">
            {categories-1}
        </Stat.ValueText>
        <Stat.Label color="blue.200" mx="auto" fontSize="21px" mt={4} >
            Categories
        </Stat.Label>
    </Stat.Root>

    <Stat.Root >
        <Stat.ValueText fontSize="40px" mx="auto">
            1000+
        </Stat.ValueText>
        <Stat.Label color="blue.200" mx="auto" fontSize="21px" mt={4}>
            Developers
        </Stat.Label>
    </Stat.Root>
</HStack>



</Flex>

);

}