import { Box, Flex, Heading, Text, Badge } from "@chakra-ui/react";
import { DollarSign } from "lucide-react";

export function ToolPricing({ pricing }) {
  return (
    <Box bg="white" rounded="2xl" shadow="lg" p={8}>
      <Flex align="center" gap={3} mb={6}>
        <Flex w={10} h={10} bg="blue.100" rounded="lg" align="center" justify="center">
          <DollarSign color="#2563EB" size={20} />
        </Flex>
        <Heading size="md" color="gray.900">Pricing Plans</Heading>
      </Flex>

      <Box>
        {pricing.map((tier, index) => (
          <Flex
            key={index}
            rounded="xl"
            p={6}
            borderWidth={2}
            align="center"
            justify="space-between"
            bg={tier.popular ? "linear(to right, #DBEAFE, #E0E7FF)" : "white"}
            borderColor={tier.popular ? "blue.500" : "gray.200"}
            _hover={!tier.popular ? { borderColor: "gray.300" } : {}}
            mb={4}
          >
            <Box flex="1">
              <Flex align="center" gap={3} mb={2}>
                <Heading fontSize="18px" color="gray.900">{tier. planTitle}</Heading>
                {tier.popular && (
                  <Badge colorScheme="blue" px={3} py={1} rounded="full" fontSize="sm">
                    Popular
                  </Badge>
                )}
              </Flex>
              <Text color="gray.600">{tier.description}</Text>
            </Box>

            <Box ml={6} textAlign="right" flexShrink={0}>
              <Text color="gray.900">{tier.price}</Text>
            </Box>
          </Flex>
        ))}
      </Box>
    </Box>
  );
}
