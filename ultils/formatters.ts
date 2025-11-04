export const formatCurrency = (value: number) => {
  if (isNaN(value)) return "";

  // Bước 1: Chỉ định dạng phần số (ví dụ: 299000 -> "299.000")
  // Chúng ta bỏ 'style: "currency"' và 'currency: "VND"' đi
  const formattedNumber = new Intl.NumberFormat("vi-VN").format(value);

  // Bước 2: Tự thêm ký tự "đ" vào cuối chuỗi đã định dạng
  return `${formattedNumber}đ`;
};
