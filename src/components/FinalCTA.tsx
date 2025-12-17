import React from 'react';
import { Box, Container, Heading, Text, VStack, Button, Icon } from '@chakra-ui/react';
import { Zap, ThumbsUp } from 'lucide-react';
import { motion } from 'framer-motion';
const MotionButton = motion(Button);
interface FinalCTAProps {
  onBuyClick: () => void;
}
export function FinalCTA({
  onBuyClick
}: FinalCTAProps) {
  return <Box as="section" w="full" bgGradient="linear(to-br, #FF6B3D, #FF4500)" color="white" py={{
    base: 16,
    md: 24
  }} textAlign="center">
      <Container maxW="container.lg">
        <VStack spacing={6}>
          <Icon as={Zap} w={12} h={12} color="#FFD93D" />

          <Heading size="2xl" textTransform="uppercase">
            NHẬN NGAY GÓI KIẾN THỨC 99K
          </Heading>

          <Text fontSize="xl" fontWeight="medium" maxW="2xl">
            Chỉ cần 1 ly trà sữa – bạn có ngay bộ tài liệu giúp tăng thu nhập!
          </Text>

          <MotionButton size="lg" bg="#FFD93D" color="black" _hover={{
          bg: '#FFE066'
        }} _active={{
          bg: '#E6C200'
        }} rounded="full" px={12} py={8} fontSize="xl" fontWeight="bold" boxShadow="xl" mt={4} whileHover={{
          scale: 1.05
        }} whileTap={{
          scale: 0.95
        }} onClick={onBuyClick}>
            MUA NGAY – CHỈ 99K
          </MotionButton>

          <Text fontSize="sm" fontWeight="medium" opacity={0.9}>
            <Icon as={ThumbsUp} mr={2} mb={1} />
            Thanh toán 100% an toàn – nhanh – 24/7
          </Text>
        </VStack>
      </Container>
    </Box>;
}