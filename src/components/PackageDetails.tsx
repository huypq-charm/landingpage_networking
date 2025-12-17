import React from 'react';
import { Box, Container, Heading, Text, VStack, List, ListItem, ListIcon, Button, Badge } from '@chakra-ui/react';
import { Check, Zap } from 'lucide-react';
import { motion } from 'framer-motion';
const MotionBox = motion(Box);
const MotionButton = motion(Button);
const benefits = ['Có ngay kiến thức làm dịch vụ tài chính (rút/đáo/mở thẻ)', 'Biết cách tuyển F1 mỗi ngày không cần bỏ vốn', 'Kiếm hoa hồng trực tiếp từ hệ thống AIHUBOS', 'Sở hữu tài liệu vĩnh viễn – không tính tháng', 'Hỗ trợ 1-1 miễn phí nếu gặp khó khăn'];
interface PackageDetailsProps {
  onBuyClick: () => void;
}
export function PackageDetails({
  onBuyClick
}: PackageDetailsProps) {
  return <Box w="full" bg="#FFF5E1" pb={{
    base: 12,
    md: 20
  }}>
      <Container maxW="container.md">
        <MotionBox bg="white" p={{
        base: 6,
        md: 10
      }} rounded="2xl" shadow="xl" border="2px solid" borderColor="#FF4500" position="relative" initial={{
        opacity: 0,
        y: 30
      }} whileInView={{
        opacity: 1,
        y: 0
      }} viewport={{
        once: true
      }}>
          <Badge position="absolute" top={-4} right={-4} bg="#FF4500" color="white" px={4} py={2} rounded="full" fontSize="sm" transform="rotate(12deg)">
            Chỉ 1.000 suất!
          </Badge>

          <VStack spacing={6}>
            <Heading size="lg" color="gray.800">
              Gói Kiến Thức 99K
            </Heading>

            <Box textAlign="center">
              <Text textDecoration="line-through" color="gray.500">
                299.000đ
              </Text>
              <Text fontSize="5xl" fontWeight="bold" color="#FF4500" lineHeight="1">
                99.000đ
              </Text>
              <Text fontSize="sm" color="gray.500" mt={2}>
                Tiết kiệm ngay 200.000đ – Ưu đãi có 1 không 2!
              </Text>
            </Box>

            <List spacing={4} w="full">
              {benefits.map((benefit, index) => <ListItem key={index} display="flex" alignItems="center" bg="gray.50" p={3} rounded="md">
                  <ListIcon as={Check} color="#48BB78" w={5} h={5} />
                  <Text fontSize="sm" fontWeight="medium" color="gray.700">
                    {benefit}
                  </Text>
                </ListItem>)}
            </List>

            <MotionButton w="full" size="lg" bgGradient="linear(to-r, #FF6B3D, #FF4500)" color="white" _hover={{
            bgGradient: 'linear(to-r, #FF4500, #FF6B3D)'
          }} rounded="full" fontSize="lg" fontWeight="bold" h={14} whileHover={{
            scale: 1.02
          }} whileTap={{
            scale: 0.98
          }} onClick={onBuyClick}>
              MUA NGAY – CHỈ 99K
            </MotionButton>

            <Text fontSize="xs" color="gray.500">
              Thanh toán: Momo – VietQR – ATM – Visa
            </Text>
          </VStack>
        </MotionBox>
      </Container>
    </Box>;
}