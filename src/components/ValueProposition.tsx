import React from 'react';
import { Box, Container, Heading, Text, VStack, SimpleGrid, Icon, HStack } from '@chakra-ui/react';
import { CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';
const MotionBox = motion(Box);
const benefits = ['Tìm khách hàng rút – đáo – mở thẻ tín dụng', 'Biết cách tuyển đối tác F1 kiếm hoa hồng ngay', 'Sử dụng hệ thống AIHUBOS đơn giản – hiệu quả', 'Kích hoạt tài khoản nhanh chỉ bằng vài bước KYC'];
export function ValueProposition() {
  return <Box as="section" w="full" bg="white" py={{
    base: 12,
    md: 20
  }}>
      <Container maxW="container.lg">
        <VStack spacing={10} textAlign="center">
          <MotionBox initial={{
          opacity: 0,
          y: 20
        }} whileInView={{
          opacity: 1,
          y: 0
        }} viewport={{
          once: true
        }} transition={{
          duration: 0.6
        }}>
            <Heading as="h2" size="lg" fontWeight="bold" color="gray.800" lineHeight="1.4" mb={4}>
              <Text as="span" mr={2}>
                🔥
              </Text>
              BẠN ĐANG MUỐN TÌM KHÁCH HÀNG NHANH?
              <br />
              TĂNG THU NHẬP KHÔNG CẦN VỐN?
            </Heading>

            <Text fontSize={{
            base: 'md',
            md: 'lg'
          }} color="gray.600" maxW="3xl" mx="auto" lineHeight="1.8">
              Gói Kiến Thức 99K của AIHUBOS là bộ tài liệu tinh gọn giúp bạn tìm
              khách hàng, tuyển đối tác F1 và sử dụng hệ thống AIHUBOS hiệu quả
              ngay lập tức.
            </Text>
          </MotionBox>

          <SimpleGrid columns={{
          base: 1,
          md: 2
        }} spacing={6} w="full" maxW="4xl" mx="auto">
            {benefits.map((benefit, index) => <MotionBox key={index} initial={{
            opacity: 0,
            x: index % 2 === 0 ? -20 : 20
          }} whileInView={{
            opacity: 1,
            x: 0
          }} viewport={{
            once: true
          }} transition={{
            duration: 0.5,
            delay: index * 0.1
          }}>
                <HStack align="start" spacing={3}>
                  <Icon as={CheckCircle2} color="#48BB78" w={6} h={6} flexShrink={0} mt={1} />
                  <Text color="gray.700" fontSize="lg" textAlign="left">
                    {benefit}
                  </Text>
                </HStack>
              </MotionBox>)}
          </SimpleGrid>
        </VStack>
      </Container>
    </Box>;
}