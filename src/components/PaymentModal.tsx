import React from 'react';
import { Modal, ModalOverlay, ModalContent, ModalHeader, ModalBody, ModalCloseButton, VStack, Text, Box, HStack, Image, Button, Divider, Icon, Alert, AlertIcon } from '@chakra-ui/react';
import { CreditCard, Copy, Phone } from 'lucide-react';
interface PaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
}
export function PaymentModal({
  isOpen,
  onClose
}: PaymentModalProps) {
  const paymentDetails = {
    bank: 'MSB',
    accountNumber: '0408801980080',
    accountHolder: 'Do Phuoc Nhon',
    transferContent: 'GOIKIENTHUC99K',
    amount: '99.000đ'
  };
  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    // You could add a toast notification here
  };
  return <Modal isOpen={isOpen} onClose={onClose} size="md" isCentered>
      <ModalOverlay bg="blackAlpha.800" />
      <ModalContent mx={4} maxW="400px">
        <ModalHeader bg="#F7FAFC" borderTopRadius="md">
          <HStack spacing={2}>
            <Icon as={CreditCard} color="#FF6B3D" />
            <Text fontSize="lg" fontWeight="bold" color="gray.800">
              THANH TOÁN QR CODE
            </Text>
          </HStack>
        </ModalHeader>
        <ModalCloseButton />

        <ModalBody py={6}>
          <VStack spacing={6}>
            {/* Amount */}
            <Box textAlign="center">
              <Text fontSize="sm" color="gray.600">
                Số tiền cần thanh toán
              </Text>
              <Text fontSize="3xl" fontWeight="bold" color="#FF4500">
                99.000đ
              </Text>
            </Box>

            {/* QR Code */}
            <Box bg="white" p={4} rounded="lg" border="2px solid" borderColor="gray.200" w="full">
              <VStack spacing={3}>
                <Box w="200px" h="200px" bg="gray.100" rounded="md" display="flex" alignItems="center" justifyContent="center" position="relative">
                  {/* QR Code placeholder - you can replace with actual QR code */}
                  <Image src="qr.png" alt="QR Code" w="180px" h="180px" />
                </Box>

                
              </VStack>
            </Box>

            <Text fontSize="xs" color="gray.600" textAlign="center">
              Quét mã QR bằng ứng dụng ngân hàng để thanh toán
            </Text>

            <Divider />

            {/* Payment Details */}
            <VStack spacing={3} w="full" align="stretch">
              <Box bg="gray.50" p={3} rounded="md">
                <Text fontSize="xs" color="gray.600" mb={1}>
                  Ngân Hàng
                </Text>
                <Text fontWeight="bold" color="gray.800">
                  {paymentDetails.bank}
                </Text>
              </Box>

              <Box bg="gray.50" p={3} rounded="md">
                <HStack justify="space-between">
                  <Box flex={1}>
                    <Text fontSize="xs" color="gray.600" mb={1}>
                      Số tài khoản
                    </Text>
                    <Text fontWeight="bold" color="gray.800">
                      {paymentDetails.accountNumber}
                    </Text>
                  </Box>
                  <Button size="xs" variant="ghost" colorScheme="orange" leftIcon={<Icon as={Copy} w={3} h={3} />} onClick={() => copyToClipboard(paymentDetails.accountNumber)}>
                    Sao chép
                  </Button>
                </HStack>
              </Box>

              <Box bg="gray.50" p={3} rounded="md">
                <Text fontSize="xs" color="gray.600" mb={1}>
                  Chủ tài khoản
                </Text>
                <Text fontWeight="bold" color="gray.800">
                  {paymentDetails.accountHolder}
                </Text>
              </Box>

              <Box bg="gray.50" p={3} rounded="md">
                <HStack justify="space-between">
                  <Box flex={1}>
                    <Text fontSize="xs" color="gray.600" mb={1}>
                      Nội dung chuyển khoản
                    </Text>
                    <Text fontWeight="bold" color="#FF4500">
                      {paymentDetails.transferContent}
                    </Text>
                  </Box>
                  <Button size="xs" variant="ghost" colorScheme="orange" leftIcon={<Icon as={Copy} w={3} h={3} />} onClick={() => copyToClipboard(paymentDetails.transferContent)}>
                    Sao chép
                  </Button>
                </HStack>
              </Box>

              <Box bg="gray.50" p={3} rounded="md">
                <HStack justify="space-between">
                  <Box flex={1}>
                    <Text fontSize="xs" color="gray.600" mb={1}>
                      Số tiền
                    </Text>
                    <Text fontWeight="bold" color="gray.800">
                      {paymentDetails.amount}
                    </Text>
                  </Box>
                  <Button size="xs" variant="ghost" colorScheme="orange" leftIcon={<Icon as={Copy} w={3} h={3} />} onClick={() => copyToClipboard('99000')}>
                    Sao chép
                  </Button>
                </HStack>
              </Box>
            </VStack>

            {/* Important Notes */}
            <Alert status="warning" rounded="md" fontSize="xs">
              <AlertIcon />
              <VStack align="start" spacing={1}>
                <Text fontWeight="bold">Lưu ý quan trọng:</Text>
                <Text>• Nhập chính xác nội dung chuyển khoản</Text>
                <Text>• Chuyển khoản đúng số tiền để tránh lỗi</Text>
                <Text>
                  • Tài liệu sẽ được gửi ngay sau khi xác nhận thanh toán
                </Text>
              </VStack>
            </Alert>

            {/* Support Button */}
            <Button w="full" variant="outline" colorScheme="orange" leftIcon={<Icon as={Phone} />} onClick={() => window.open('tel:0936745618')}>
              Liên hệ hỗ trợ: 0936745618
            </Button>
          </VStack>
        </ModalBody>
      </ModalContent>
    </Modal>;
}