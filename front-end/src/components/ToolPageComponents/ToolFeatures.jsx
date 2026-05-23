import { Box, Flex, Grid, Heading, Text } from "@chakra-ui/react";
import { Sparkles } from "lucide-react";

export function ToolFeatures({ features }) {
  return (
    <Box bg="white" rounded="2xl" shadow="lg" p={8}>
      <Flex align="center" gap={3} mb={6}>
        <Flex w={10} h={10} bg="purple.100" rounded="lg" align="center" justify="center">
          <Sparkles color="#7F3FBF" size={20} />
        </Flex>
        <Heading size="md" color="gray.900">Key Features</Heading>
      </Flex>

      <Grid templateColumns={{ md: "repeat(2, 1fr)" }} gap={6}>
        {features.map((feature, index) => (
          <Box key={index} borderLeft="4px solid" borderColor="purple.400" pl={4}>
            <Heading fontSize="18px" mb={2} color="#0F172A">{feature.title}</Heading>
            <Text color="gray.600">{feature.description}</Text>
          </Box>
        ))}
      </Grid>
    </Box>
  );
}
