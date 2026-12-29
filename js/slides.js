/* ============================================================================
   SLIDES METADATA & TEXTBOOK DATASET (HĐ4 - Physics 11)
   Single source of truth for slide order, transitions, and statistics.
   ============================================================================ */

window.PRESENTATION_DATA = {
  slides: [
    { id: "slide-1",  index: 1,  title: "Lực căng mặt ngoài của nước", transition: "zoom-in" },
    { id: "slide-2",  index: 2,  title: "Giới thiệu lực căng mặt ngoài", transition: "mask-reveal" },
    { id: "slide-3",  index: 3,  title: "Vì sao nước tinh khiết khó thổi bong bóng?", transition: "image-reveal" },
    { id: "slide-4",  index: 4,  title: "Vai trò của xà phòng", transition: "morph" },
    { id: "slide-5",  index: 5,  title: "Câu hỏi khoa học trọng tâm", transition: "push-up" },
    { id: "slide-6",  index: 6,  title: "Mục tiêu thí nghiệm", transition: "slide-reveal" },
    { id: "slide-7",  index: 7,  title: "Dụng cụ thí nghiệm", transition: "parallax" },
    { id: "slide-8",  index: 8,  title: "Tiến hành thí nghiệm", transition: "push-left" },
    { id: "slide-9",  index: 9,  title: "Thu thập và ghép nhóm số liệu", transition: "crossfade" },
    { id: "slide-10", index: 10, title: "Bảng tần số ghép nhóm (HĐ4)", transition: "slide-reveal" },
    { id: "slide-11", index: 11, title: "Phân tích số liệu thống kê", transition: "morph" },
    { id: "slide-12", index: 12, title: "So sánh biểu đồ & Kết luận", transition: "zoom-in" },
    { id: "slide-13", index: 13, title: "Ứng dụng thực tiễn: Giặt quần áo bằng nước ấm", transition: "image-reveal" },
    { id: "slide-14", index: 14, title: "Tổng kết bài trình bày", transition: "zoom-out" }
  ],

  experiment: {
    intervals: [
      "[4;6)", "[6;8)", "[8;10)", "[10;12)",
      "[12;14)", "[14;16)", "[16;18)", "[18;20)"
    ],
    midpoints: [5, 7, 9, 11, 13, 15, 17, 19],
    width: 2,
    group1: {
      name: "Nhóm 1 (Nước ở nhiệt độ phòng)",
      shortName: "Nhóm 1",
      frequencies: [1, 1, 8, 7, 4, 4, 1, 0],
      n: 26,
      sumFX: 290,
      mean: 290 / 26,       // ≈ 11.15 cm
      median: 10 + ((13 - 10) / 7) * 2, // ≈ 10.86 cm
      mode: 8 + (7 / (7 + 1)) * 2       // = 9.75 cm
    },
    group2: {
      name: "Nhóm 2 (Nước nóng 70–80°C)",
      shortName: "Nhóm 2",
      frequencies: [0, 0, 1, 2, 1, 7, 7, 2],
      n: 20,
      sumFX: 306,
      mean: 306 / 20,       // = 15.30 cm
      median: 14 + ((10 - 4) / 7) * 2, // ≈ 15.71 cm
      mode: 16              // ≈ 16 cm (two adjacent modal classes [14;16) and [16;18), f=7)
    }
  }
};
