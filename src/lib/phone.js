// Số Việt Nam: 0 hoặc +84, rồi di động (3, 5, 7, 8, 9 và 8 số) hoặc máy bàn (2 và 9 số)
export function isVietnamesePhone(value) {
  return /^(0|\+84)([35789]\d{8}|2\d{9})$/.test(value.replace(/[\s.\-()]/g, ''));
}
