export type EditionId =
  | "mizu"
  | "sora"
  | "matcha"
  | "yuzu"
  | "sakura"
  | "kuro";

export interface EditionSpec {
  id: EditionId;
  name: string;
  subtitle: string;
  primaryHex: string;
  tintHex: string;
  shellHex: string;
  motifVi: string;
  eyeStyleVi: string;
  priceLabel: string;
  imageSrc: string;
  alt: string;
}

export interface HighlightCard {
  id: "touch" | "glass" | "focus";
  tag: string;
  tagColorClass: string;
  title: string;
  description: string;
  imageSrc: string;
  alt: string;
  span: "wide" | "compact";
}

export interface MagneticAccessoryItem {
  id: "sprout" | "cat-ears" | "grad-cap" | "sunglasses";
  name: string;
  priceLabel: string;
  description: string;
  imageSrc: string;
  alt: string;
  tintClass: string;
}

export interface HardwareSpecPill {
  id: "color" | "display" | "touch" | "magnet" | "internals";
  label: string;
  caption: string;
  iconName: string;
}

export const CANONICAL_DIMENSIONS = {
  enclosure: "74–78 × 42–44 × 26–28 mm",
  cornerRadius: "R = 14–16 mm",
  display: "320 × 172 px IPS (1.47\" ST7789)",
  touchStrip: "48–52 mm (3 vùng Trái - Giữa - Phải)",
  internals: "ESP32-S3-N16R8 Mini · MAX98357A · Loa 3020 (8Ω 2W)",
  magnets: "Neodim 5 × 2 mm ẩn dưới mặt trên",
} as const;

export const EDITIONS: EditionSpec[] = [
  {
    id: "mizu",
    name: "Mizu",
    subtitle: "Aqua Splash",
    primaryHex: "#38BDF8",
    tintHex: "#E0F2FE",
    shellHex: "#B8E3F5",
    motifVi: "Gợn sóng nước khắc chìm mảnh quanh cạnh bên.",
    eyeStyleVi: "Mắt cười cong giọt nước mềm.",
    priceLabel: "449.000₫",
    imageSrc: "/assets/images/edition-mizu.webp",
    alt: "Desk Buddy phiên bản Mizu thân ngang bo góc màu xanh ngọc",
  },
  {
    id: "sora",
    name: "Sora",
    subtitle: "Luminous Blue",
    primaryHex: "#6366F1",
    tintHex: "#E0E7FF",
    shellHex: "#C7D2FE",
    motifVi: "Quỹ đạo sao mảnh chạy chéo mặt lưng.",
    eyeStyleVi: "Mắt cười bán nguyệt sắc nét.",
    priceLabel: "449.000₫",
    imageSrc: "/assets/images/edition-sora.webp",
    alt: "Desk Buddy phiên bản Sora thân ngang bo góc màu xanh lam tím",
  },
  {
    id: "matcha",
    name: "Matcha",
    subtitle: "Sage Moss",
    primaryHex: "#22C55E",
    tintHex: "#DCFCE7",
    shellHex: "#CBE3D0",
    motifVi: "Gân lá mầm đối xứng hai bên hông vỏ.",
    eyeStyleVi: "Mắt cười hạt đậu tròn hiền.",
    priceLabel: "449.000₫",
    imageSrc: "/assets/images/edition-matcha.webp",
    alt: "Desk Buddy phiên bản Matcha thân ngang bo góc màu xanh lá",
  },
  {
    id: "yuzu",
    name: "Yuzu",
    subtitle: "Butter Glow",
    primaryHex: "#EAB308",
    tintHex: "#FEF9C3",
    shellHex: "#F4E49C",
    motifVi: "Chấm bi ánh nắng rải đều nửa dưới lưng máy.",
    eyeStyleVi: "Mắt cười tia sáng nhỏ vui tươi.",
    priceLabel: "449.000₫",
    imageSrc: "/assets/images/edition-yuzu.webp",
    alt: "Desk Buddy phiên bản Yuzu thân ngang bo góc màu vàng bơ",
  },
  {
    id: "sakura",
    name: "Sakura",
    subtitle: "Blush Cloud",
    primaryHex: "#F43F5E",
    tintHex: "#FFE4E6",
    shellHex: "#F5CBD6",
    motifVi: "Cánh hoa anh đào dập nổi góc trên bên phải.",
    eyeStyleVi: "Mắt cười cánh hoa cong nhẹ.",
    priceLabel: "449.000₫",
    imageSrc: "/assets/images/edition-sakura.webp",
    alt: "Desk Buddy phiên bản Sakura thân ngang bo góc màu hồng phấn",
  },
  {
    id: "kuro",
    name: "Kuro",
    subtitle: "Matte Obsidian",
    primaryHex: "#F59E0B",
    tintHex: "#FEF3C7",
    shellHex: "#1C1C21",
    motifVi: "Đường phay xước công nghiệp tối giản sau lưng.",
    eyeStyleVi: "Mắt thanh ngang kính ngắm.",
    priceLabel: "449.000₫",
    imageSrc: "/assets/images/edition-kuro.webp",
    alt: "Desk Buddy phiên bản Kuro thân ngang bo góc màu đen nhám",
  },
];

export const HIGHLIGHTS: HighlightCard[] = [
  {
    id: "touch",
    tag: "Thanh cảm ứng 48–52 mm",
    tagColorClass: "text-emerald-600",
    title: "Vuốt nhẹ cạnh trên. Chuyển trọn nhịp cảm xúc.",
    description:
      "Dải cảm ứng phẳng 3 vùng (Trái - Giữa - Phải) liền mạch dọc cạnh đỉnh, không nút bấm lồi.",
    imageSrc: "/assets/images/highlight-touch.webp",
    alt: "Cận cảnh thanh cảm ứng phẳng 48 đến 52 mm trên cạnh đỉnh Desk Buddy",
    span: "wide",
  },
  {
    id: "glass",
    tag: "Kính đen khói R = 15 mm",
    tagColorClass: "text-sky-600",
    title: "Liền mạch mọi góc nhìn.",
    description:
      "Mặt kính đen khói tràn viền đồng tâm cùng vỏ nhám mịn, sắc nét ban ngày và dịu mắt ban đêm.",
    imageSrc: "/assets/images/highlight-glass.webp",
    alt: "Góc nghiêng mặt kính đen khói liền mạch trên thân máy ngang bo góc",
    span: "compact",
  },
  {
    id: "focus",
    tag: "Màn IPS ngang 320×172",
    tagColorClass: "text-amber-600",
    title: "Vòng tròn tập trung kèm nhãn chữ ngang.",
    description:
      "Không gian hiển thị ngang rộng rãi cho đôi mắt biểu cảm, vòng Focus 25p/50p và lời nhắn.",
    imageSrc: "/assets/images/highlight-focus.webp",
    alt: "Giao diện vòng tròn tập trung ngang kèm nhãn chữ trên thân máy Desk Buddy",
    span: "compact",
  },
];

export const MAGNETIC_ACCESSORIES: MagneticAccessoryItem[] = [
  {
    id: "sprout",
    name: "Mầm cây",
    priceLabel: "49.000₫",
    description: "Gắn hít vào cạnh đỉnh thân máy ngang qua nam châm Neodim ẩn.",
    imageSrc: "/assets/images/accessory-sprout.webp",
    alt: "Phụ kiện Mầm cây nam châm gắn trên cạnh trên Desk Buddy ngang",
    tintClass: "bg-emerald-50 text-emerald-700",
  },
  {
    id: "cat-ears",
    name: "Tai mèo",
    priceLabel: "59.000₫",
    description: "Cặp tai mèo đối xứng ôm khít hai góc bo R = 14–16 mm trên đỉnh.",
    imageSrc: "/assets/images/accessory-cat-ears.webp",
    alt: "Phụ kiện Tai mèo nam châm gắn trên cạnh trên Desk Buddy ngang",
    tintClass: "bg-rose-50 text-rose-700",
  },
  {
    id: "grad-cap",
    name: "Mũ tốt nghiệp",
    priceLabel: "69.000₫",
    description: "Chiếc mũ tốt nghiệp nhỏ gọn đồng hành mùa thi và đồ án.",
    imageSrc: "/assets/images/accessory-grad-cap.webp",
    alt: "Phụ kiện Mũ tốt nghiệp nam châm gắn trên cạnh trên Desk Buddy ngang",
    tintClass: "bg-indigo-50 text-indigo-700",
  },
  {
    id: "sunglasses",
    name: "Kính râm",
    priceLabel: "59.000₫",
    description: "Phụ kiện kính râm nam châm gài gọn trước mặt kính đen khói.",
    imageSrc: "/assets/images/accessory-sunglasses.webp",
    alt: "Phụ kiện Kính râm nam châm gắn trước mặt kính Desk Buddy ngang",
    tintClass: "bg-sky-50 text-sky-700",
  },
];

export const HARDWARE_SPEC_PILLS: HardwareSpecPill[] = [
  {
    id: "color",
    label: "Sáu sắc màu độc bản",
    caption:
      "Thân máy ngang bo tròn 76 × 43 × 27 mm (R = 14–16 mm) phủ sơn nhám mịn, giữ nguyên dáng hình học chuẩn cho cả 6 phiên bản màu.",
    iconName: "palette",
  },
  {
    id: "display",
    label: "Mặt kính đen khói & IPS 320×172",
    caption:
      "Mặt kính đen khói tràn viền che tấm nền IPS trần xoay ngang 320×172 px (1.47 inch ST7789), vùng an toàn 4 góc đồng tâm vỏ máy.",
    iconName: "display",
  },
  {
    id: "touch",
    label: "Thanh cảm ứng phẳng 48–52 mm",
    caption:
      "Dải cảm ứng 3 vùng (Trái - Giữa - Phải) kéo dài dọc cạnh trên phẳng, cho phép vuốt mượt mà không cần nút bấm cơ.",
    iconName: "touch",
  },
  {
    id: "magnet",
    label: "Nam châm Neodim 5×2 mm ẩn",
    caption:
      "Hệ nam châm gắn ẩn dưới bề mặt trên giữ vững Mầm cây, Tai mèo, Mũ tốt nghiệp và Kính râm chỉ bằng một cú chạm.",
    iconName: "magnet",
  },
  {
    id: "internals",
    label: "Kiến trúc ESP32-S3 & loa 3020",
    caption:
      "Bo mạch ESP32-S3-N16R8 Mini (32 × 22.4 × 4 mm) đặt cạnh mạch MAX98357A và loa buồng kín 3020 (30 × 20 × 7.1 mm, 8Ω 2W) nằm ngang gọn gàng.",
    iconName: "chip",
  },
];
