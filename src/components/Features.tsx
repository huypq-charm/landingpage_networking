import React from 'react';
import { Box, Container, Heading, Text, VStack, SimpleGrid, Icon, List, ListItem, ListIcon, Badge } from '@chakra-ui/react';
import { BookOpen, CreditCard, Users, Check, Gift } from 'lucide-react';
import { motion } from 'framer-motion';
const MotionBox = motion(Box);
const features = [{
  icon: BookOpen,
  title: 'SÁCH HƯỚNG DẪN TÌM KHÁCH HÀNG "GIẢI PHÁT THẾ"',
  items: ['Cách tìm đúng tệp khách đang cần xoay vốn', 'Bộ 20 kịch bản nhắn tin/gọi điện chốt sale', 'Chiến lược tìm khách 0đ không cần chạy quảng cáo', 'Công thức nâng hạn mức và mở thẻ chuẩn bank', 'Mẹo xử lý từ chối & giữ chân khách hàng tái chính'],
  badge: '✨ Chỉ cần áp dụng 1–2 kỹ thuật đã có khách ngay.'
}, {
  icon: CreditCard,
  title: 'HƯỚNG DẪN KYC TÀI KHOẢN AIHUBOS',
  items: ['Chụp giấy tờ chuẩn để KYC duyệt nhanh', 'Tránh 7 lỗi khiến tài khoản bị từ chối', 'Mở quyền sử dụng trọn bộ tính năng AIHUBOS', 'Kích hoạt mã giới thiệu để tuyển đối tác'],
  badge: '✨ KYC đúng – kích hoạt nhanh – bắt đầu kiếm tiền ngay.'
}, {
  icon: Users,
  title: 'HƯỚNG DẪN KIẾM ĐỐI TÁC F1',
  items: ['Bộ bài đăng tuyển F1 chuyển đổi mạnh', '10 mẫu tin nhắn mời tăng tỷ lệ phản hồi', 'Kịch bản gọi điện 45 giây chốt F1 ngay', 'Bí quyết lọc người phù hợp – tránh người không tiềm năng', 'Hướng dẫn F1 tự vận hành mà không cần bạn kèm cặp'],
  badge: '✨ F1 nhiều → hoa hồng tăng → thu nhập đều mỗi ngày.'
}];
export function Features() {
  return <Box as="section" w="full" bg="gray.50" py={{
    base: 12,
    md: 20
  }}>
      <Container maxW="container.xl">
        <VStack spacing={12}>
          <Heading as="h2" size="xl" textAlign="center" color="gray.800">
            <Icon as={Gift} color="#FF6B3D" mr={2} mb={1} />
            BẠN NHẬN ĐƯỢC NHỮNG GÌ TRONG GÓI 99K?
          </Heading>

          <SimpleGrid columns={{
          base: 1,
          lg: 3
        }} spacing={8} w="full">
            {features.map((feature, index) => <MotionBox key={index} bg="white" p={8} rounded="lg" shadow="lg" position="relative" initial={{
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
          }} whileHover={{
            y: -4,
            shadow: 'xl'
          }}>
                <VStack align="start" spacing={6} h="full">
                  <Box bg="#FF6B3D" p={3} rounded="xl" color="white">
                    <Icon as={feature.icon} w={8} h={8} />
                  </Box>

                  <Heading size="md" color="gray.800" minH={{
                lg: '3.5rem'
              }}>
                    {feature.title}
                  </Heading>

                  <List spacing={3} flex={1}>
                    {feature.items.map((item, idx) => <ListItem key={idx} display="flex" alignItems="flex-start" color="gray.600">
                        <ListIcon as={Check} color="blue.500" mt={1} />
                        <Text as="span" fontSize="sm">
                          {item}
                        </Text>
                      </ListItem>)}
                  </List>

                  <Box bg="#FFD93D" p={4} rounded="md" w="full" mt="auto">
                    <Text fontSize="sm" fontWeight="medium" color="gray.900">
                      {feature.badge}
                    </Text>
                  </Box>
                </VStack>
              </MotionBox>)}
          </SimpleGrid>
        </VStack>
      </Container>
    </Box>;
}