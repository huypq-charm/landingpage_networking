import React from 'react';
import { Box, Container, Heading, Text, SimpleGrid, Icon, VStack } from '@chakra-ui/react';
import { BookOpen, Heart, ShieldCheck } from 'lucide-react';
import { motion } from 'framer-motion';
const MotionBox = motion(Box);
const commitments = [{
  icon: BookOpen,
  text: 'Tài liệu rõ ràng – dễ hiểu – áp dụng ngay'
}, {
  icon: Heart,
  text: 'Không hiệu quả – hỗ trợ 1-1 miễn phí'
}, {
  icon: ShieldCheck,
  text: 'Mua 1 lần – sở hữu trọn đời'
}];
export function Commitments() {
  return <Box as="section" w="full" bg="white" py={{
    base: 12,
    md: 20
  }}>
      <Container maxW="container.lg">
        <VStack spacing={12}>
          <Heading as="h2" size="lg" textAlign="center" color="gray.800">
            <Text as="span" color="#FF4500" mr={2}>
              💖
            </Text>
            CAM KẾT TỪ AIHUBOS
          </Heading>

          <SimpleGrid columns={{
          base: 1,
          md: 3
        }} spacing={8} w="full">
            {commitments.map((item, index) => <MotionBox key={index} textAlign="center" initial={{
            opacity: 0,
            y: 20
          }} whileInView={{
            opacity: 1,
            y: 0
          }} viewport={{
            once: true
          }} transition={{
            duration: 0.5,
            delay: index * 0.2
          }}>
                <VStack spacing={4}>
                  <Box bg="#FF6B3D" w={16} h={16} rounded="full" display="flex" alignItems="center" justifyContent="center" color="white" shadow="lg">
                    <Icon as={item.icon} w={8} h={8} />
                  </Box>
                  <Text fontWeight="medium" color="gray.600" maxW="xs">
                    {item.text}
                  </Text>
                </VStack>
              </MotionBox>)}
          </SimpleGrid>
        </VStack>
      </Container>
    </Box>;
}