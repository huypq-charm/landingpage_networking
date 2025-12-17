import React from 'react';
import { Box, Container, Heading, Text, VStack, Progress } from '@chakra-ui/react';
import { motion } from 'framer-motion';
const MotionBox = motion(Box);
const MotionText = motion(Text);
export function SocialProof() {
  return <Box w="full" bg="#FFF5E1" pb={{
    base: 12,
    md: 20
  }}>
      <Container maxW="container.md">
        <MotionBox bg="white" p={8} rounded="xl" shadow="lg" border="2px solid" borderColor="#FFD93D" textAlign="center" initial={{
        opacity: 0,
        scale: 0.9
      }} whileInView={{
        opacity: 1,
        scale: 1
      }} viewport={{
        once: true
      }}>
          <VStack spacing={4}>
            <Heading size="md" color="gray.800">
              👉 ĐÃ CÓ NGƯỜI ĐĂNG MUA! 🔥
            </Heading>

            <Text fontSize="4xl" fontWeight="bold" color="#FF4500">
              859
              <Text as="span" fontSize="xl" color="gray.500">
                /1000
              </Text>
            </Text>

            <Text color="gray.600">người đã mua gói này</Text>

            <Box w="full" maxW="md">
              <Progress value={85.9} size="lg" colorScheme="orange" rounded="full" hasStripe isAnimated />
            </Box>

            <MotionText fontSize="sm" fontWeight="bold" color="#FF4500" bg="rgba(255, 69, 0, 0.1)" px={6} py={3} rounded="full" border="2px solid" borderColor="#FF4500" animate={{
            scale: [1, 1.05, 1],
            boxShadow: ['0 0 0 0 rgba(255, 69, 0, 0.4)', '0 0 0 8px rgba(255, 69, 0, 0)', '0 0 0 0 rgba(255, 69, 0, 0)']
          }} transition={{
            duration: 2,
            repeat: Infinity,
            ease: 'easeInOut'
          }}>
              ⚡ Chỉ còn 141 suất ưu đãi!
            </MotionText>

            <Text fontSize="xs" color="gray.500">
              Sau khi hết, giá sẽ tăng lên 299.000đ
            </Text>
          </VStack>
        </MotionBox>
      </Container>
    </Box>;
}