// components/quickview/types.ts

// THÊM StaticImageData để chuẩn bị
import { StaticImageData } from "next/image";

export interface QuickViewProduct {
  rating: number | null | undefined;
  commentCount: unknown;
  reviewCount: unknown;
  imageSrc: string | StaticImageData | (string | StaticImageData)[]; // <-- SỬA LẠI: Chấp nhận nhiều kiểu ảnh
  name: string;
  price: number;
  unit: string;
  stockStatus: string;
  isNew?: boolean;
  salePercent?: number;
  originalPrice?: number;
}
