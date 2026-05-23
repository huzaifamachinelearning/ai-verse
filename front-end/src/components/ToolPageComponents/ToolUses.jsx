import { Box, Flex, Grid, Heading, Text } from "@chakra-ui/react";
import { Lightbulb } from "lucide-react";

export function ToolUses({ uses }) {
  return (
    <Box bg="white" rounded="2xl" shadow="lg" p={8}>
      <Flex align="center" gap={3} mb={6}>
        <Flex w={10} h={10} bg="orange.100" rounded="lg" align="center" justify="center">
          <Lightbulb color="#F97316" size={20} />
        </Flex>
        <Heading size="md" color="gray.900">Use Cases</Heading>
      </Flex>

      <Grid templateColumns={{ md: "repeat(2, 1fr)", lg: "repeat(3, 1fr)" }} gap={6}>
        {uses.map((use, index) => (
          <Box
            key={index}
            // bgGradient="linear(to-br, orange.50, amber.50)"
            // bgGradient="linear(to-br, orange.50, orange.100)"
            bg="orange.50"
            rounded="xl"
            p={6}
            border="1px"
            borderColor="orange.100"
          >
            <Heading fontSize="18px" mb={3} color="gray.900">{use.name}</Heading>
            <Text color="gray.600" >{use.description}</Text>
          </Box>
        ))}
      </Grid>
    </Box>
  );
}
