import React from 'react';
import { Box, Button, Container, Heading, Text, VStack, Stack, Icon, Badge } from '@chakra-ui/react';
import { Landmark } from 'lucide-react';
import { motion } from 'framer-motion';
const MotionBox = motion(Box);
const MotionHeading = motion(Heading);
const MotionText = motion(Text);
const MotionButton = motion(Button);
interface HeroProps {
  onBuyClick: () => void;
}
export function Hero({
  onBuyClick
}: HeroProps) {
  return <Box as="section" w="full" bgGradient="linear(to-br, #FF6B3D, #FF4500)" color="white" py={{
    base: 12,
    md: 20,
    lg: 24
  }} textAlign="center" overflow="hidden">
      <Container maxW="container.xl">
        <VStack spacing={8}>
          {/* Logo Section */}
          <MotionBox initial={{
          opacity: 0,
          y: -20
        }} animate={{
          opacity: 1,
          y: 0
        }} transition={{
          duration: 0.5
        }}>
            <VStack spacing={1}>
              <Icon as={Landmark} w={10} h={10} color="black" />
              <Text fontSize="sm" fontWeight="bold" letterSpacing="widest" color="black" fontFamily="serif">
                AIHUB
              </Text>
              <Text fontSize="xs" color="blackAlpha.700" mt={-1}>
                Luxury Intelligence Eternity
              </Text>
            </VStack>
          </MotionBox>

          {/* Special Offer Badge */}
          <MotionBox initial={{
          opacity: 0,
          scale: 0.8
        }} animate={{
          opacity: 1,
          scale: 1
        }} transition={{
          duration: 0.5,
          delay: 0.2
        }}>
            <Badge bg="#FFD93D" color="black" px={6} py={2} borderRadius="full" textTransform="none" fontSize={{
            base: 'sm',
            md: 'md'
          }} fontWeight="medium" boxShadow="sm">
              🔥 Ưu đãi đặc biệt cho 1.000 người đầu tiên
            </Badge>
          </MotionBox>

          {/* Main Headline */}
          <MotionHeading as="h1" size="2xl" fontWeight="900" color="#1A202C" lineHeight="1.2" maxW="4xl" mx="auto" textTransform="uppercase" initial={{
          opacity: 0,
          y: 20
        }} animate={{
          opacity: 1,
          y: 0
        }} transition={{
          duration: 0.5,
          delay: 0.4
        }}>
            GÓI KIẾN THỨC 99K – ƯU ĐÃI ĐẶC BIỆT
          </MotionHeading>

          {/* Pricing */}
          <MotionText fontSize={{
          base: 'lg',
          md: 'xl'
        }} fontWeight="medium" initial={{
          opacity: 0
        }} animate={{
          opacity: 1
        }} transition={{
          duration: 0.5,
          delay: 0.6
        }}>
            <Text as="span" color="whiteAlpha.800">
              Giá trị gốc:{' '}
              <Text as="span" textDecoration="line-through">
                299.000đ
              </Text>
            </Text>
            <Text as="span" mx={2}>
              →
            </Text>
            <Text as="span" color="white" fontWeight="bold">
              Ưu đãi chỉ còn: 99.000đ
            </Text>
          </MotionText>

          {/* Description */}
          <MotionText fontSize={{
          base: 'md',
          md: 'lg'
        }} maxW="3xl" mx="auto" color="whiteAlpha.900" initial={{
          opacity: 0
        }} animate={{
          opacity: 1
        }} transition={{
          duration: 0.5,
          delay: 0.8
        }}>
            Nhận ngay bộ 3 tài liệu độc quyền giúp bạn làm chủ hệ thống AIHUBOS
            & kiếm đối tác F1 nhanh chóng
          </MotionText>

          {/* CTA Buttons */}
          <Stack direction={{
          base: 'column',
          sm: 'row'
        }} spacing={4} pt={4} w="full" justify="center">
            <MotionButton size="lg" bg="#FFD93D" color="black" _hover={{
            bg: '#FFE066'
          }} _active={{
            bg: '#E6C200'
          }} rounded="full" px={8} fontSize="md" fontWeight="bold" boxShadow="lg" initial={{
            opacity: 0,
            x: -20
          }} animate={{
            opacity: 1,
            x: 0
          }} transition={{
            duration: 0.5,
            delay: 1
          }} whileHover={{
            scale: 1.05
          }} whileTap={{
            scale: 0.95
          }} onClick={onBuyClick}>
              MUA NGAY – CHỈ 99K
            </MotionButton>
            <MotionButton size="lg" variant="outline" color="white" borderColor="white" _hover={{
            bg: 'whiteAlpha.200'
          }} _active={{
            bg: 'whiteAlpha.300'
          }} rounded="full" px={8} fontSize="md" fontWeight="medium" initial={{
            opacity: 0,
            x: 20
          }} animate={{
            opacity: 1,
            x: 0
          }} transition={{
            duration: 0.5,
            delay: 1
          }} whileHover={{
            scale: 1.05
          }} whileTap={{
            scale: 0.95
          }}>
              Xem chi tiết
            </MotionButton>
          </Stack>
        </VStack>
      </Container>
    </Box>;
}