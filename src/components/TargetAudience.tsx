import React from 'react';
import { Box, Container, Heading, Text, SimpleGrid, Icon, VStack, HStack } from '@chakra-ui/react';
import { Target } from 'lucide-react';
import { motion } from 'framer-motion';
const MotionBox = motion(Box);
const audiences = ['Người làm dịch vụ tài chính (rút/đáo/mở thẻ)', 'Người muốn tuyển đối tác kiếm thêm thu nhập', 'Người mới vào nghề cần tài liệu đơn giản – dễ học', 'Người muốn có thêm thu nhập 2–5 triệu/tháng không cần vốn', 'Người đang dùng AIHUBOS nhưng chưa biết cách khai thác'];
export function TargetAudience() {
  return <Box as="section" w="full" bg="white" py={{
    base: 12,
    md: 20
  }}>
      <Container maxW="container.lg">
        <VStack spacing={10}>
          <Heading as="h2" size="xl" textAlign="center" color="gray.800">
            <Icon as={Target} color="#FF6B3D" mr={2} mb={1} />
            GÓI 99K PHÙ HỢP CHO AI?
          </Heading>

          <SimpleGrid columns={{
          base: 1,
          md: 2
        }} spacing={6} w="full">
            {audiences.map((audience, index) => <MotionBox key={index} bg="gray.50" p={6} rounded="lg" gridColumn={index === 4 ? {
            md: '1 / -1'
          } : 'auto'} initial={{
            opacity: 0,
            scale: 0.95
          }} whileInView={{
            opacity: 1,
            scale: 1
          }} viewport={{
            once: true
          }} transition={{
            duration: 0.4,
            delay: index * 0.1
          }} whileHover={{
            scale: 1.02,
            backgroundColor: '#FFF5F0'
          }}>
                <HStack spacing={4}>
                  <Icon as={Target} color="#FF6B3D" w={6} h={6} flexShrink={0} />
                  <Text fontSize="lg" color="gray.700" fontWeight="medium">
                    {audience}
                  </Text>
                </HStack>
              </MotionBox>)}
          </SimpleGrid>
        </VStack>
      </Container>
    </Box>;
}