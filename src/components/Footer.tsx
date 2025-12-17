import React from 'react';
import { Box, Container, Text, VStack, Icon } from '@chakra-ui/react';
import { Landmark } from 'lucide-react';
export function Footer() {
  return <Box as="footer" w="full" bg="#2D3748" color="white" py={12}>
      <Container maxW="container.lg">
        <VStack spacing={4} textAlign="center">
          <Icon as={Landmark} w={8} h={8} color="gray.400" />
          <Text fontSize="sm" color="gray.400">
            Hệ thống đào tạo và hỗ trợ kinh doanh dịch vụ tài chính
          </Text>
          <Text fontSize="xs" color="gray.600">
            © 2025 AIHUBOS. All rights reserved.
          </Text>
        </VStack>
      </Container>
    </Box>;
}