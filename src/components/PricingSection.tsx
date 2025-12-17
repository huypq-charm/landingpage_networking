import React, { useEffect, useState } from 'react';
import { Box, Container, Heading, Text, VStack, HStack, Icon } from '@chakra-ui/react';
import { Timer } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
const MotionBox = motion(Box);
const MotionText = motion(Text);
export function PricingSection() {
  const [timeLeft, setTimeLeft] = useState({
    hours: 10,
    minutes: 45,
    seconds: 30
  });
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) return {
          ...prev,
          seconds: prev.seconds - 1
        };
        if (prev.minutes > 0) return {
          ...prev,
          minutes: prev.minutes - 1,
          seconds: 59
        };
        if (prev.hours > 0) return {
          ...prev,
          hours: prev.hours - 1,
          minutes: 59,
          seconds: 59
        };
        return prev;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);
  const TimeUnit = ({
    value,
    label
  }: {
    value: number;
    label: string;
  }) => <VStack spacing={1}>
      <Box bg="white" color="#FF4500" w={{
      base: 16,
      md: 20
    }} h={{
      base: 16,
      md: 20
    }} rounded="lg" display="flex" alignItems="center" justifyContent="center" shadow="md" fontSize={{
      base: '2xl',
      md: '3xl'
    }} fontWeight="bold" overflow="hidden" position="relative">
        <AnimatePresence mode="popLayout">
          <MotionText key={value} initial={{
          y: -20,
          opacity: 0,
          rotateX: -90
        }} animate={{
          y: 0,
          opacity: 1,
          rotateX: 0
        }} exit={{
          y: 20,
          opacity: 0,
          rotateX: 90
        }} transition={{
          duration: 0.5,
          ease: 'easeOut'
        }} position="absolute">
            {value.toString().padStart(2, '0')}
          </MotionText>
        </AnimatePresence>
      </Box>
      <Text fontSize="xs" fontWeight="bold" color="white" textTransform="uppercase">
        {label}
      </Text>
    </VStack>;
  return <Box as="section" w="full" bg="#FFF5E1" py={{
    base: 12,
    md: 20
  }}>
      <Container maxW="container.lg">
        <VStack spacing={8} textAlign="center">
          <Heading as="h2" size="xl" color="gray.800">
            GIÁ GỐC 299.000đ – ƯU ĐÃI 99.000đ
          </Heading>
          <Text color="gray.600">
            Chỉ dành cho 1.000 người đầu tiên – hết số lượng giá trở về 299k
          </Text>

          <MotionBox bgGradient="linear(to-r, #FF6B3D, #FF4500)" p={8} rounded="xl" shadow="xl" w="full" maxW="2xl" initial={{
          opacity: 0,
          y: 20
        }} whileInView={{
          opacity: 1,
          y: 0
        }} viewport={{
          once: true
        }}>
            <VStack spacing={6}>
              <HStack color="white" spacing={2}>
                <Icon as={Timer} />
                <Text fontWeight="bold">ƯU ĐÃI KẾT THÚC SAU:</Text>
              </HStack>

              <HStack spacing={4}>
                <TimeUnit value={timeLeft.hours} label="Giờ" />
                <Text color="white" fontSize="2xl" fontWeight="bold" pb={6}>
                  :
                </Text>
                <TimeUnit value={timeLeft.minutes} label="Phút" />
                <Text color="white" fontSize="2xl" fontWeight="bold" pb={6}>
                  :
                </Text>
                <TimeUnit value={timeLeft.seconds} label="Giây" />
              </HStack>

              <Text color="white" fontSize="sm" fontWeight="medium">
                ⚡ Nhanh tay để không bỏ lỡ giá ưu đãi 99k!
              </Text>
            </VStack>
          </MotionBox>
        </VStack>
      </Container>
    </Box>;
}