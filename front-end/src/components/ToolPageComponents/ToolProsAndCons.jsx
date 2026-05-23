import { Box, Flex, Grid, Heading, Text } from "@chakra-ui/react";
import { ThumbsUp, ThumbsDown } from "lucide-react";

export function ToolProsAndCons({ pros, cons }) {
  return (
    <Grid templateColumns={{ md: "repeat(2, 1fr)" }} gap={6}>
      {/* Pros */}
      <Box bg="white" rounded="2xl" shadow="lg" p={8}>
        <Flex align="center" gap={3} mb={6}>
          <Flex w={10} h={10} bg="green.100" rounded="lg" align="center" justify="center">
            <ThumbsUp color="#16A34A" size={20} />
          </Flex>
          <Heading size="md" color="gray.900">Pros</Heading>
        </Flex>

        <Box>
          {pros.map((pro, index) => (
            <Flex key={index} gap={3} mb={4} align="center">
              <Flex w={6} h={6} bg="green.100" rounded="full" align="center" justify="center" flexShrink={0}>
                <Box w={2} h={2} bg="green.600" rounded="full"></Box>
              </Flex>
              <Text color="gray.700">{pro}</Text>
            </Flex>
          ))}
        </Box>
      </Box>

      {/* Cons */}
      <Box bg="white" rounded="2xl" shadow="lg" p={8}>
        <Flex align="center" gap={3} mb={6}>
          <Flex w={10} h={10} bg="red.100" rounded="lg" align="center" justify="center">
            <ThumbsDown color="#DC2626" size={20} />
          </Flex>
          <Heading size="md" color="gray.900">Cons</Heading>
        </Flex>

        <Box>
          {cons.map((con, index) => (
            <Flex key={index} gap={3} mb={4} align="center">
              <Flex w={6} h={6} bg="red.100" rounded="full" align="center" justify="center" flexShrink={0}>
                <Box w={2} h={2} bg="red.600" rounded="full"></Box>
              </Flex>
              <Text color="gray.700">{con}</Text>
            </Flex>
          ))}
        </Box>
      </Box>
    </Grid>
  );
}
