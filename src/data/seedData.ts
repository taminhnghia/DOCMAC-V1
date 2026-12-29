import { StudioData } from '../types';

export const HERO_IMAGE = '/src/assets/docmac/hero-about-docmac.jpg';
export const ABOUT_IMAGE = '/src/assets/docmac/profile-docmac.jpg';

export const SEED_DATA: StudioData = {
  version: 2,
  projects: [
    {
      id: 'proj-trau-viet',
      slug: 'trau-viet',
      index: '01',
      title: {
        vi: 'Trầu Việt — Di Sản Mỹ Thuật',
        en: 'Trầu Việt — Heritage Identity',
      },
      client: 'Trầu Việt',
      year: '2026',
      location: { vi: 'TP. Hồ Chí Minh', en: 'Ho Chi Minh City' },
      category: 'packaging',
      disciplines: [
        { vi: 'Nhận diện thương hiệu', en: 'Brand Identity' },
        { vi: 'Bao bì mỹ thuật', en: 'Artisanal Packaging' },
        { vi: 'Minh họa vẽ tay', en: 'Hand-Drawn Illustration' },
      ],
      summary: {
        vi: 'Thiết kế thương hiệu và hộp quà sơn mài – mỹ thuật Trầu Lễ lấy cảm hứng từ long phụng, hoa sen và nét vẽ truyền thống Việt Nam.',
        en: 'Heritage brand identity and artisanal lacquer-inspired packaging uniting Vietnamese dragon, crane, and lotus iconography.',
      },
      challenge: {
        vi: 'Đưa một biểu tượng văn hóa truyền thống vào bao bì quà tặng đương đại mà không rơi vào khuôn mẫu hoài cổ rườm rà.',
        en: 'Translate an iconic cultural ritual into contemporary luxury packaging without nostalgic clutter.',
      },
      approach: {
        vi: 'Độc Mác khai thác nghệ thuật minh họa vẽ tay độ chi tiết cao, kết hợp chữ cách điệu riêng cho Trầu Lễ trên nền sắc xanh ngọc, đỏ son và vàng đồng.',
        en: 'DOCMAC developed highly detailed original illustrations, bespoke Trầu Lễ lettering, and rich emerald, vermilion, and antique gold textures.',
      },
      outcome: {
        vi: 'Bộ quà tặng được các nhà sưu tầm và đối tác doanh nghiệp lựa chọn làm tặng phẩm văn hóa dịp lễ Tết 2026.',
        en: 'Adopted as a flagship cultural corporate gift series across hospitality and diplomatic collections in 2026.',
      },
      imageUrl: '/src/assets/docmac/trau-viet.jpg',
      featured: true,
      aspect: 'landscape',
    },
    {
      id: 'proj-fenice-bar',
      slug: 'fenice-bar',
      index: '02',
      title: {
        vi: 'Fenice Bar & Lounge',
        en: 'Fenice Bar & Lounge',
      },
      client: 'Fenice Hospitality',
      year: '2024',
      location: { vi: 'TP. Hồ Chí Minh', en: 'Ho Chi Minh City' },
      category: 'interior',
      disciplines: [
        { vi: 'Thiết kế nội thất', en: 'Interior Architecture' },
        { vi: 'Thi công hoàn thiện', en: 'Turnkey Build' },
        { vi: 'Thiết kế ánh sáng', en: 'Lighting Direction' },
      ],
      summary: {
        vi: 'Tổ hợp giải trí 3 tầng nổi bật với quầy bar inox mạ đồng điêu khắc hình cánh phượng hoàng cùng ánh sáng hổ phách đầy mê hoặc.',
        en: 'A three-story hospitality destination anchored by a sculpted copper-mirror phoenix bar and warm recessed amber light.',
      },
      challenge: {
        vi: 'Kết nối ba trải nghiệm khác biệt — cocktail bar, nhà hàng fine-dining và pub lounge — trong một ngôn ngữ kiến trúc tái sinh xuyên suốt.',
        en: 'Unify three distinct evening experiences under one cohesive, unmistakable architectural statement.',
      },
      approach: {
        vi: 'Chế tác thủ công hệ vòm inox bóng gương phản chiếu ánh sáng vàng ấm, đối lập cùng tường đá thô và bàn da trầm lắng.',
        en: 'Hand-fabricated curved mirror-metal arches catching warm linear glow, contrasted against raw textured stone and dark leather seating.',
      },
      outcome: {
        vi: 'Không gian hoàn thiện đúng tiến độ thi công, trở thành điểm hẹn cocktail và ẩm thực nổi bật ngay khi khai trương.',
        en: 'Delivered on schedule as a turnkey build, establishing a signature nocturnal landmark upon opening.',
      },
      imageUrl: '/src/assets/docmac/fenice-bar.jpg',
      featured: true,
      aspect: 'landscape',
    },
    {
      id: 'proj-vigonut-cashew',
      slug: 'vigonut-cashew',
      index: '03',
      title: {
        vi: 'Vigonut’s — Bao Bì Hạt Điều',
        en: 'Vigonut’s — Cashew Packaging',
      },
      client: 'Vigonut’s',
      year: '2025',
      location: { vi: 'Bình Phước & TP.HCM', en: 'Binh Phuoc & HCMC' },
      category: 'illustration',
      disciplines: [
        { vi: 'Thiết kế bao bì', en: 'Packaging Design' },
        { vi: 'Tranh minh họa', en: 'Editorial Illustration' },
        { vi: 'Chỉ đạo nghệ thuật', en: 'Art Direction' },
      ],
      summary: {
        vi: 'Bộ bao bì hạt điều Việt Nam minh họa hoàn toàn bằng tay, lấy cảm hứng từ nét khắc gỗ dân gian Đông Hồ gần gũi và giàu bản sắc.',
        en: 'Vietnamese cashew packaging illustrated entirely by hand, channeling the warmth and character of Đông Hồ folk woodblocks.',
      },
      challenge: {
        vi: 'Giúp nông sản Việt nổi bật trên kệ hàng quốc tế bằng ngôn ngữ đồ họa mộc mạc, bền vững và giàu bản sắc.',
        en: 'Elevate Vietnamese agricultural produce for international shelves through sustainable materials and authentic storytelling.',
      },
      approach: {
        vi: 'Từ bản phác thảo chì và bút mực trên giấy kraft của nghệ sĩ Độc Mác, hình tượng em bé ôm hạt điều được hoàn thiện sống động để kể câu chuyện quê hương.',
        en: 'Beginning as raw graphite and ink sketches on kraft stock, the cheerful cashew figure brings unmistakable human warmth to every pack.',
      },
      outcome: {
        vi: 'Mở rộng phân phối sang hệ thống cửa hàng đặc sản cao cấp và kênh quà tặng xuất khẩu.',
        en: 'Expanded placement across specialty gourmet retailers and export gift channels.',
      },
      imageUrl: '/src/assets/docmac/vigonut-cashew.jpg',
      featured: true,
      aspect: 'landscape',
    },
    {
      id: 'proj-hoa-long-interior',
      slug: 'hoa-long-jsc-interior',
      index: '04',
      title: {
        vi: 'Hoa Long JSC — Không Gian Wabi-Sabi',
        en: 'Hoa Long JSC — Wabi-Sabi Office',
      },
      client: 'Hoa Long JSC',
      year: '2023',
      location: { vi: 'TP. Hồ Chí Minh', en: 'Ho Chi Minh City' },
      category: 'interior',
      disciplines: [
        { vi: 'Thiết kế nội thất', en: 'Interior Design' },
        { vi: 'Vật liệu tự nhiên', en: 'Material Curation' },
        { vi: 'Đồ gỗ đo ni đóng giày', en: 'Bespoke Joinery' },
      ],
      summary: {
        vi: 'Văn phòng điều hành theo tinh thần Wabi-Sabi với quầy lễ tân gỗ nan cong, hệ tủ mây tre đan và ánh sáng vàng ấm áp.',
        en: 'An executive office crafted around quiet Wabi-Sabi warmth: fluted timber reception, woven rattan shelving, and gentle grazing light.',
      },
      challenge: {
        vi: 'Chuyển hóa không gian làm việc doanh nghiệp thành nơi nuôi dưỡng sự tập trung, an tĩnh và cảm hứng sáng tạo bền bỉ.',
        en: 'Transform a conventional corporate office into a serene environment supporting deep focus and human warmth.',
      },
      approach: {
        vi: 'Phối hợp gỗ tự nhiên soi rãnh, vách mây mắt cáo khung thép mảnh và cây xanh tán mềm để giữ sự mộc mạc thanh lịch.',
        en: 'Paired fluted natural timber, framed cane webbing panels, and minimalist greenery for enduring organic calm.',
      },
      outcome: {
        vi: 'Tạo nên chuẩn mực không gian làm việc giàu tính nhân văn và được nhiều đối tác kiến trúc đánh giá cao.',
        en: 'Set a calm benchmark for human-centered workspace design widely admired by visiting partners.',
      },
      imageUrl: '/src/assets/docmac/hoa-long-interior.jpg',
      featured: true,
      aspect: 'landscape',
    },
    {
      id: 'proj-yen-sao-nguyet-kim',
      slug: 'yen-sao-nguyet-kim',
      index: '05',
      title: {
        vi: 'Yến Sào Nguyệt Kim',
        en: 'Nguyệt Kim Bird’s Nest',
      },
      client: 'Yến Sào Nguyệt Kim',
      year: '2025',
      location: { vi: 'TP. Hồ Chí Minh', en: 'Ho Chi Minh City' },
      category: 'branding',
      disciplines: [
        { vi: 'Chiến lược thương hiệu', en: 'Brand Strategy' },
        { vi: 'Thiết kế nhận diện', en: 'Visual Identity' },
        { vi: 'Thiết kế hộp quà', en: 'Gift Box System' },
      ],
      summary: {
        vi: 'Nhận diện và bao bì yến sào cao cấp với biểu trưng chim yến, mặt trăng và tổ yến cách điệu tối giản trên nền giấy mỹ thuật dập chìm.',
        en: 'Minimalist bird’s nest identity weaving crescent moon, swiftlet, and nest silhouettes into tactile debossed cotton paper.',
      },
      challenge: {
        vi: 'Khác biệt hóa khỏi lối thiết kế vàng đỏ phô trương thường thấy trên thị trường quà biếu sức khỏe.',
        en: 'Break away from ornate red-and-gold clichés common across traditional wellness gifting.',
      },
      approach: {
        vi: 'Hệ thống biểu tượng đường nét mạch lạc kết hợp bộ chữ tùy biến riêng, tạo cảm giác thanh tao, thuần khiết và đáng tin cậy.',
        en: 'A clean circular emblem paired with bespoke Vietnamese display typography conveys quiet purity and heritage trust.',
      },
      outcome: {
        vi: 'Khẳng định vị thế thanh lịch cho thương hiệu ngay từ dòng sản phẩm ra mắt đầu tiên.',
        en: 'Positioned the brand as an understated, contemporary gift icon from its inaugural release.',
      },
      imageUrl: '/src/assets/docmac/yen-sao-nguyet-kim.jpg',
      featured: true,
      aspect: 'landscape',
    },
    {
      id: 'proj-maya-maison',
      slug: 'maya-maison-dart',
      index: '06',
      title: {
        vi: 'Maya — Maison d’Art',
        en: 'Maya — Maison d’Art',
      },
      client: 'Maya Maison',
      year: '2024',
      location: { vi: 'TP. Hồ Chí Minh', en: 'Ho Chi Minh City' },
      category: 'branding',
      disciplines: [
        { vi: 'Nhận diện thương hiệu', en: 'Brand Identity' },
        { vi: 'Chỉ đạo mỹ thuật', en: 'Art Direction' },
        { vi: 'Biển hiệu kiến trúc', en: 'Architectural Signage' },
      ],
      summary: {
        vi: 'Hệ thống nhận diện nghệ thuật với chữ nổi đồng xước và hoa văn đối xứng trên nền tường đá vôi dưới nắng chiều.',
        en: 'An intimate art maison identity expressed through sculpted brushed-brass lettering and floral symmetry across limewash stone.',
      },
      challenge: {
        vi: 'Dung hòa chất thơ cổ điển châu Âu với vẻ mộc mạc tự nhiên của khu vườn nghệ thuật Á Đông.',
        en: 'Harmonize classical European poise with the organic stillness of a sun-drenched Eastern courtyard.',
      },
      approach: {
        vi: 'Thiết kế bộ chữ display cổ điển kết hợp biểu trưng hoa bốn cánh thanh thoát, hoàn thiện bằng đồng đánh xước bắt sáng tự nhiên.',
        en: 'Crafted custom sculptural serif letterforms and a four-petal monogram rendered in warm matte bronze.',
      },
      outcome: {
        vi: 'Tạo nên dấu ấn thị giác mang tính biểu tượng cho chuỗi triển lãm và sự kiện nghệ thuật 2024–2025.',
        en: 'Established an iconic physical and editorial signature across private exhibitions and seasonal showcases.',
      },
      imageUrl: '/src/assets/docmac/maya-maison.jpg',
      featured: true,
      aspect: 'landscape',
    },
    {
      id: 'proj-thuong-uyen-wine',
      slug: 'thuong-uyen-wine',
      index: '07',
      title: {
        vi: 'Thượng Uyển Wine',
        en: 'Thượng Uyển Wine',
      },
      client: 'Thượng Uyển',
      year: '2025',
      location: { vi: 'Hà Nội & TP.HCM', en: 'Hanoi & HCMC' },
      category: 'packaging',
      disciplines: [
        { vi: 'Bao bì rượu thủ công', en: 'Spirits Packaging' },
        { vi: 'Mỹ thuật truyền thống', en: 'Traditional Illustration' },
        { vi: 'Nhận diện thương hiệu', en: 'Brand Identity' },
      ],
      summary: {
        vi: 'Bộ sưu tập rượu yến vàng 24K mang hơi thở cung đình với minh họa kiến trúc cổ và chim yến ép nhũ vàng sang trọng.',
        en: 'Limited-edition 24K gold bird’s nest spirits packaging featuring palace line illustrations and foil-stamped typography.',
      },
      challenge: {
        vi: 'Dung hòa chiều sâu văn hóa phương Đông với thẩm mỹ đương đại của phân khúc rượu biếu tuyển chọn.',
        en: 'Balance royal Vietnamese heritage with refined collectible spirits presentation.',
      },
      approach: {
        vi: 'Phối ba sắc thái vàng kim, xanh ngọc lục bảo và xanh lam hoàng gia cùng nét vẽ cung đình tinh xảo trên hộp cứng cao cấp.',
        en: 'Developed three collector colorways — imperial gold, emerald, and royal sapphire — united by intricate palace etchings.',
      },
      outcome: {
        vi: 'Tạo nên bộ sưu tập phiên bản giới hạn đậm chất trưng bày nghệ thuật.',
        en: 'Produced a limited collectible release celebrated for its gallery presence.',
      },
      imageUrl: '/src/assets/docmac/thuong-uyen-wine.jpg',
      featured: false,
      aspect: 'landscape',
    },
    {
      id: 'proj-pavet-fashion',
      slug: 'pavet-local-fashion',
      index: '08',
      title: {
        vi: 'PAVET — Thời Trang Bền Vững',
        en: 'PAVET — Sustainable Fashion',
      },
      client: 'PAVET',
      year: '2025',
      location: { vi: 'TP. Hồ Chí Minh', en: 'Ho Chi Minh City' },
      category: 'branding',
      disciplines: [
        { vi: 'Định vị thương hiệu', en: 'Brand Positioning' },
        { vi: 'Hệ thống nhận diện', en: 'Visual Identity' },
        { vi: 'Nhãn mác & Social', en: 'Tags & Social System' },
      ],
      summary: {
        vi: 'Thương hiệu thời trang nội địa mang thông điệp “Burn To Keep Warm” với cấu trúc chữ tối giản và ấn phẩm truyền thông sắc nét.',
        en: 'An independent fashion label built around “Burn To Keep Warm,” uniting architectural wordmarks and bold editorial launch systems.',
      },
      challenge: {
        vi: 'Truyền tải tinh thần ấm áp, bền vững mà vẫn sắc sảo và trẻ trung trên từng trang phục.',
        en: 'Communicate slow-fashion warmth without losing a sharp, editorial streetwear silhouette.',
      },
      approach: {
        vi: 'Thiết kế biểu trưng đối xứng tối giản, ấn phẩm báo giấy lookbook và quy chuẩn hình ảnh mạng xã hội đồng nhất.',
        en: 'Built a crisp geometric crest, newsprint lookbook system, and high-contrast digital campaign grid.',
      },
      outcome: {
        vi: 'Tạo dựng bản sắc rõ nét trong cộng đồng yêu thời trang thiết kế tại TP.HCM.',
        en: 'Established a distinct cult following across Vietnam’s independent design fashion scene.',
      },
      imageUrl: '/src/assets/docmac/pavet-fashion.jpg',
      featured: false,
      aspect: 'landscape',
    },
    {
      id: 'proj-mid-autumn-gifts',
      slug: 'mid-autumn-corporate-gifts',
      index: '09',
      title: {
        vi: 'Haidilao — Quà Tặng Trung Thu Vẽ Tay',
        en: 'Haidilao — Mid-Autumn Gifts',
      },
      client: 'Haidilao',
      year: '2025',
      location: { vi: 'TP. Hồ Chí Minh', en: 'Ho Chi Minh City' },
      category: 'packaging',
      disciplines: [
        { vi: 'Minh họa nghệ thuật', en: 'Fine Illustration' },
        { vi: 'Thiết kế hộp quà', en: 'Seasonal Packaging' },
      ],
      summary: {
        vi: 'Hộp bánh Trung Thu phiên bản giới hạn cho Haidilao với minh họa thỏ ngọc, núi mây và hoa đào dập nổi ép nhũ vàng tinh xảo.',
        en: 'Limited-edition Mid-Autumn gift box crafted for Haidilao with sculpted rabbit relief, painted peaks, and satin gold foil.',
      },
      challenge: {
        vi: 'Làm mới câu chuyện đêm rằm quen thuộc thành món quà đáng lưu giữ lâu dài sau mùa lễ hội.',
        en: 'Reimagine nostalgic reunion storytelling into keepsake packaging worthy of lingering beyond the season.',
      },
      approach: {
        vi: 'Kết hợp minh họa truyền thống, khuôn dập 3D tạo chiều sâu và bảng màu đỏ son – vàng kem trang nhã.',
        en: 'Combined painterly folk hills, sculpted focal relief, and dignified crimson-and-ivory foil finishes.',
      },
      outcome: {
        vi: 'Gây ấn tượng mạnh mẽ với khách hàng doanh nghiệp và thực khách trong mùa lễ hội 2025.',
        en: 'Delivered a signature seasonal collectible embraced across corporate gifting partners in 2025.',
      },
      imageUrl: '/src/assets/docmac/mid-autumn-gifts.jpg',
      featured: false,
      aspect: 'landscape',
    },
    {
      id: 'proj-mikenco-office',
      slug: 'mikenco-office-store',
      index: '10',
      title: {
        vi: 'Mikenco — Office & Local Store',
        en: 'Mikenco — Office & Local Store',
      },
      client: 'Mikenco',
      year: '2025',
      location: { vi: 'Hà Nội & TP.HCM', en: 'Hanoi & HCMC' },
      category: 'interior',
      disciplines: [
        { vi: 'Nội thất văn phòng', en: 'Office Interior' },
        { vi: 'Không gian bán lẻ', en: 'Retail Space' },
        { vi: 'Thi công nội thất', en: 'Construction' },
      ],
      summary: {
        vi: 'Thiết kế văn phòng và phòng họp Mikenco nổi bật với vách gạch kính hổ phách, bàn gỗ nguyên tấm chân gạch mộc và bê tông thô.',
        en: 'Flagship office concept fusing glowing amber glass-block walls, raw live-edge timber, and brutalist stacked concrete.',
      },
      challenge: {
        vi: 'Tạo không gian vừa đủ nghiêm túc cho đội ngũ sáng tạo, vừa đủ mạnh mẽ để phản ánh DNA đường phố của thương hiệu.',
        en: 'Balance focused workspace functionality with the bold cultural pulse of a flagship fashion label.',
      },
      approach: {
        vi: 'Khai thác tương phản mạnh mẽ giữa ánh sáng cam nóng, ghế mây khung thép và mảng kính tối xuyên sáng.',
        en: 'Engineered dramatic material contrast pairing translucent amber blocks, cane cantilever seating, and smoked glazing.',
      },
      outcome: {
        vi: 'Tăng cường trải nghiệm nhận diện thực tế tại cả không gian làm việc và cửa hàng.',
        en: 'Elevated brand immersion for both studio teams and visiting retail clients.',
      },
      imageUrl: '/src/assets/docmac/mikenco-office.jpg',
      featured: false,
      aspect: 'landscape',
    },
    {
      id: 'proj-seventfloors-studio',
      slug: 'seventfloors-studio',
      index: '11',
      title: {
        vi: 'Sevenfloors Studio',
        en: 'Sevenfloors Studio',
      },
      client: 'Sevenfloors',
      year: '2023',
      location: { vi: 'TP. Hồ Chí Minh', en: 'Ho Chi Minh City' },
      category: 'interior',
      disciplines: [
        { vi: 'Nội thất tối giản', en: 'Minimalist Interior' },
        { vi: 'Tối ưu ánh sáng', en: 'Daylight Planning' },
      ],
      summary: {
        vi: 'Không gian sảnh lễ tân và trưng bày tối giản tông trắng xám, điểm nhấn đèn điêu khắc uốn lượn cùng kệ trưng bày cân đối.',
        en: 'Minimalist gallery-white reception and studio space anchored by a floating sculptural ribbon light and balanced shelving.',
      },
      challenge: {
        vi: 'Tối ưu công năng linh hoạt cho nhiều bối cảnh sản xuất mà vẫn giữ được vẻ thanh thoát cố định.',
        en: 'Maximize adaptability for changing sets while preserving timeless calm in every corner.',
      },
      approach: {
        vi: 'Bảng màu đơn sắc sáng, bề mặt đá xám mờ và đường nét kiến trúc gọn gàng không chi tiết thừa.',
        en: 'Deployed a serene monochrome palette, matte stone surfaces, and uncluttered geometric proportions.',
      },
      outcome: {
        vi: 'Trở thành địa điểm ghi hình yêu thích của nhiều thương hiệu thời trang và mỹ phẩm nội địa.',
        en: 'Became a sought-after shooting space for independent fashion and beauty labels.',
      },
      imageUrl: '/src/assets/docmac/seventfloors-studio.jpg',
      featured: false,
      aspect: 'landscape',
    },
    {
      id: 'proj-aka-ryu-traditional',
      slug: 'docmac-traditional-art-aka-ryu',
      index: '12',
      title: {
        vi: 'Aka Ryu — Mỹ Thuật Truyền Thống',
        en: 'Aka Ryu — Traditional Art Series',
      },
      client: 'Aka Ryu Yakitori',
      year: '2025',
      location: { vi: 'TP. Hồ Chí Minh', en: 'Ho Chi Minh City' },
      category: 'illustration',
      disciplines: [
        { vi: 'Minh họa nghệ thuật', en: 'Fine Illustration' },
        { vi: 'Bao bì F&B', en: 'F&B Packaging' },
      ],
      summary: {
        vi: 'Hệ thống ly giấy và bao bì ẩm thực Nhật Bản vẽ tay theo phong cách mộc bản kết hợp nhịp điệu đồ họa đường phố táo bạo.',
        en: 'Expressive hand-drawn paper cup packaging merging bold woodblock ink strokes with contemporary izakaya energy.',
      },
      challenge: {
        vi: 'Biến vật dụng mang đi bình thường thành tác phẩm nghệ thuật khách hàng thích thú chụp ảnh và lưu giữ.',
        en: 'Turn everyday takeaway vessels into collectible graphic statements guests love to share.',
      },
      approach: {
        vi: 'Vẽ tay họa tiết rồng đỏ và chữ thư pháp kết hợp sắc đỏ son – đen tuyền trên nền giấy kraft mộc.',
        en: 'Combined fierce vermilion dragon artwork and dynamic lettering printed across tactile unbleached paper.',
      },
      outcome: {
        vi: 'Góp phần lan tỏa mạnh mẽ nhận diện quán nướng yakitori tại trung tâm Quận 1.',
        en: 'Amplified organic social visibility and unmistakable identity for the District 1 izakaya.',
      },
      imageUrl: '/src/assets/docmac/traditional-art.jpg',
      featured: false,
      aspect: 'landscape',
    },
    {
      id: 'proj-lagoon-bar',
      slug: 'lagoon-bar-interior',
      index: '13',
      title: {
        vi: 'Lagoon Bar — Interior Design',
        en: 'Lagoon Bar — Interior Design',
      },
      client: 'Lagoon Hospitality',
      year: '2024',
      location: { vi: 'TP. Hồ Chí Minh', en: 'Ho Chi Minh City' },
      category: 'interior',
      disciplines: [
        { vi: 'Thiết kế nội thất', en: 'Interior Design' },
        { vi: 'Thi công hoàn thiện', en: 'Turnkey Build' },
      ],
      summary: {
        vi: 'Thiết kế và thi công trọn gói không gian bar giàu chiều sâu ánh sáng và vật liệu tương phản ấm áp.',
        en: 'Full-scope bar design and turnkey build sculpted through layered lighting and warm tactile textures.',
      },
      challenge: {
        vi: 'Xây dựng không gian giải trí thân mật, riêng tư mà vẫn giữ được năng lượng cuốn hút khi về đêm.',
        en: 'Create an intimate nocturnal venue balancing calm privacy with magnetic evening warmth.',
      },
      approach: {
        vi: 'Tổ chức luồng di chuyển mạch lạc, sử dụng ánh sáng gián tiếp và chất liệu bề mặt thô mộc.',
        en: 'Choreographed spatial flow with indirect architectural glow and rich matte surface finishes.',
      },
      outcome: {
        vi: 'Bàn giao đúng tiến độ và vận hành ổn định ngay sau ngày khai trương.',
        en: 'Completed on schedule and opened smoothly to enthusiastic local patrons.',
      },
      imageUrl: '/src/assets/docmac/lagoon-bar.jpg',
      featured: false,
      aspect: 'landscape',
    },
    {
      id: 'proj-nong-grill',
      slug: 'nong-farm-to-grill',
      index: '14',
      title: {
        vi: 'Nong — Farm to Grill',
        en: 'Nong — Farm to Grill',
      },
      client: 'Nong Hospitality',
      year: '2025',
      location: { vi: 'TP. Hồ Chí Minh', en: 'Ho Chi Minh City' },
      category: 'branding',
      disciplines: [
        { vi: 'Nhận diện F&B', en: 'F&B Identity' },
        { vi: 'Thiết kế sự kiện', en: 'Launch Direction' },
      ],
      summary: {
        vi: 'Hệ thống nhận diện thương hiệu và không gian trải nghiệm cho nhà hàng nướng nông sản Nong — Farm to Grill.',
        en: 'Comprehensive F&B brand identity and launch visual world for Nong — Farm to Grill.',
      },
      challenge: {
        vi: 'Kể câu chuyện nguồn gốc nông trại một cách tự nhiên, gần gũi và giàu sức hút với khách trẻ.',
        en: 'Express agricultural provenance with sincerity and modern social appeal.',
      },
      approach: {
        vi: 'Kết hợp ánh sáng sân vườn ấm áp, bảng hiệu chữ bo tròn thân thiện và phong cách hình ảnh chân thật.',
        en: 'Paired warm garden signage, welcoming rounded wordmarks, and candid community photography.',
      },
      outcome: {
        vi: 'Thu hút đông đảo thực khách và cộng đồng sáng tạo tham dự sự kiện ra mắt.',
        en: 'Drew strong turnout and organic buzz throughout the inaugural dining season.',
      },
      imageUrl: '/src/assets/docmac/nong-grill.jpg',
      featured: false,
      aspect: 'landscape',
    },
  ],

  articles: [
    {
      id: 'art-wabi-sabi-2026',
      slug: 'wabi-sabi-trong-thiet-ke-duong-dai',
      date: '2026-04-12',
      displayDate: { vi: '12 tháng 04, 2026', en: 'April 12, 2026' },
      category: { vi: 'Triết lý thiết kế', en: 'Philosophy' },
      readTime: { vi: '5 phút đọc', en: '5 min read' },
      title: {
        vi: 'Bạn hiểu thế nào là “Nghệ thuật”? Triết lý Wabi-Sabi tại xưởng Độc Mác',
        en: 'What Is “Art” to You? Our Wabi-Sabi Philosophy at DOCMAC',
      },
      excerpt: {
        vi: 'Khi thị trường chạy đua với sự hoàn hảo công nghiệp, những bề mặt thô mộc và đường nét vẽ tay lại chạm đến cảm xúc lâu bền hơn.',
        en: 'In an era obsessed with industrial perfection, raw materials and hand-drawn imperfections carry deeper emotional permanence.',
      },
      content: {
        vi: [
          'Mỗi người có một cái chạm, một thế giới quan và góc nhìn riêng dành cho “nghệ thuật”. Làm nghệ thuật không nhất thiết phải đi so sánh, vì chẳng ai có thước đo chính xác cho cái xấu hay cái đẹp. Bởi vậy, bí quyết của Độc Mác là tự tin định hình phong cách riêng và tôn trọng câu chuyện nguyên bản của từng khách hàng.',
          'Với niềm tin đó, chúng tôi định hướng thiết kế theo triết lý Wabi-Sabi — “vẻ đẹp của những điều không hoàn hảo, vô thường và dở dang”. Wabi là sự đơn sơ, bình dị, hòa hợp với thiên nhiên; Sabi là sự tĩnh tại lắng đọng qua năm tháng.',
          'Trong hơn 8 năm đồng hành cùng các thương hiệu ẩm thực, nông sản, thời trang và không gian kiến trúc, chúng tôi nhận ra khách hàng ngày càng khao khát sự chân thật. Một chiếc hộp giấy không cần ép kim dày đặc — chỉ cần thớ giấy có hồn, một nét dập chìm vừa đủ và câu chuyện xuất xứ được kể bằng tất cả sự tôn trọng.',
        ],
        en: [
          'Every person holds a distinct perspective on art. Creative craft needs no rigid scoreboard — what matters is cultivating an authentic voice rooted in the real story of each brand we partner with.',
          'That conviction guides our practice around Wabi-Sabi: the beauty of things imperfect, impermanent, and incomplete. Wabi honors understated simplicity in harmony with nature; Sabi appreciates the quiet patina left by time.',
          'Across eight years crafting identities, packaging, and interiors, we have witnessed audiences gravitate back toward honesty — tactile papers, thoughtful proportion, and hand-drawn human warmth.',
        ],
      },
      imageUrl: '/src/assets/docmac/profile-docmac.jpg',
      published: true,
    },
    {
      id: 'art-hand-drawn-packaging',
      slug: 'suc-manh-net-ve-tay-trong-bao-bi-viet',
      date: '2026-02-28',
      displayDate: { vi: '28 tháng 02, 2026', en: 'February 28, 2026' },
      category: { vi: 'Bao bì & Mỹ thuật', en: 'Packaging & Craft' },
      readTime: { vi: '4 phút đọc', en: '4 min read' },
      title: {
        vi: 'Từ tranh Đông Hồ đến bao bì hạt điều Vigonut’s: Khi di sản bước lên kệ hàng hiện đại',
        en: 'From Đông Hồ Woodblocks to Vigonut’s: Bringing Heritage to Modern Shelves',
      },
      excerpt: {
        vi: 'Cách đội ngũ minh họa Độc Mác chuyển hóa tinh thần mỹ thuật dân gian thành hệ thống bao bì tối giản đủ sức đi xa ra thế giới.',
        en: 'How our illustration desk translated traditional Vietnamese folk motifs into an authentic, export-ready packaging system.',
      },
      content: {
        vi: [
          'Khi bắt tay vào dự án bao bì hạt điều Vigonut’s, câu hỏi đầu tiên chúng tôi đặt ra không phải là “màu nào bắt mắt nhất”, mà là “nét nào thực sự thuộc về đất và người Việt Nam”.',
          'Thay vì sao chép nguyên bản một bức tranh dân gian lên nhãn hộp, chúng tôi nghiên cứu nhịp điệu đường nét khắc gỗ, cách bố cục mảng đặc – rỗng và tinh thần mộc mạc của mực in tự nhiên. Từ đó, từng nhân vật em bé ôm hạt điều được phác thảo hoàn toàn bằng tay trên giấy kraft.',
          'Khi hoàn thiện in ấn, nét vẽ giản dị mang hơi thở quê hương giúp sản phẩm Việt trở nên sang trọng, bền vững và khác biệt rõ nét trên thị trường trong nước lẫn quốc tế.',
        ],
        en: [
          'When we opened the Vigonut’s packaging brief, our first question was not which color pops loudest on a supermarket aisle — it was which line genuinely belongs to Vietnamese soil and craft.',
          'Rather than pasting folk paintings wholesale onto a box, we studied woodblock carving rhythms and expressive ink lines, sketching our cheerful cashew figure by hand directly on kraft board.',
          'The result transforms everyday agricultural produce into a warm, memorable artifact celebrating Vietnamese identity.',
        ],
      },
      imageUrl: '/src/assets/docmac/vigonut-cashew.jpg',
      published: true,
    },
    {
      id: 'art-lighting-material-fenice',
      slug: 'doi-thoai-anh-sang-va-vat-lieu-fenice-bar',
      date: '2026-01-15',
      displayDate: { vi: '15 tháng 01, 2026', en: 'January 15, 2026' },
      category: { vi: 'Nội thất & Không gian', en: 'Interior & Space' },
      readTime: { vi: '6 phút đọc', en: '6 min read' },
      title: {
        vi: 'Đối thoại giữa thép mạ đồng, đá thô và ánh sáng tại tổ hợp Fenice Bar',
        en: 'A Dialogue of Brushed Copper, Stone, and Shadow at Fenice Bar',
      },
      excerpt: {
        vi: 'Ghi chép quá trình thiết kế và thi công trọn gói ba tầng không gian ẩm thực – giải trí với ánh sáng được tiết chế tối đa.',
        en: 'Field notes from designing and building a three-story hospitality complex sculpted by reflection and warm architectural light.',
      },
      content: {
        vi: [
          'Với Fenice Bar, chúng tôi theo đuổi ý tưởng đôi cánh phượng hoàng tái sinh qua chất liệu inox mạ đồng uốn lượn thủ công. Toàn bộ hệ vòm phía sau quầy bar hoạt động như một tác phẩm điêu khắc ánh sáng khổng lồ.',
          'Bề mặt kim loại phản chiếu dịu mắt dải đèn hổ phách, kết hợp cùng tường đá thô sẫm màu và nội thất da ấm áp. Từng chuyển động của ly rượu và người pha chế trở thành tâm điểm tự nhiên giữa không gian.',
          'Đó cũng là cách Độc Mác tiếp cận kiến trúc thương mại: kết hợp kỹ thuật thi công tinh xảo với cảm xúc thị giác để mỗi vị khách nhớ mãi khoảnh khắc ngồi lại.',
        ],
        en: [
          'At Fenice Bar, the concept of phoenix rebirth comes alive through hand-formed copper-tinted steel arches rising behind the main counter.',
          'Reflective curved surfaces soften warm linear lighting against dark mineral stone and supple leather stools, turning cocktail service into quiet theater.',
          'That synthesis of fabrication craft and atmospheric restraint defines every commercial space DOCMAC builds.',
        ],
      },
      imageUrl: '/src/assets/docmac/fenice-bar.jpg',
      published: true,
    },
    {
      id: 'art-docmac-8-years',
      slug: 'hanh-trinh-doc-mac-tu-2017',
      date: '2025-06-06',
      displayDate: { vi: '06 tháng 06, 2025', en: 'June 06, 2025' },
      category: { vi: 'Chuyện xưởng', en: 'Studio Journal' },
      readTime: { vi: '3 phút đọc', en: '3 min read' },
      title: {
        vi: 'Từ 06/06/2017: Hành trình kiên định với tinh thần mỹ thuật thủ công và bền vững',
        en: 'Since June 2017: Years Committed to Hand-Crafted, Enduring Design',
      },
      excerpt: {
        vi: 'Nhìn lại chặng đường hơn một trăm dự án lớn nhỏ và lý do Độc Mác vẫn vẽ phác thảo bằng tay trước khi mở máy tính.',
        en: 'Reflecting on over a hundred collaborations and why every DOCMAC project still begins on paper before touching a screen.',
      },
      content: {
        vi: [
          'Ngày 06/06/2017, Công ty TNHH Thiết kế Độc Mác chính thức ra đời với niềm tin giản dị: mỗi thương hiệu đều xứng đáng có một bản sắc riêng không pha trộn.',
          'Đi qua nhiều biến động của thị trường, công cụ thiết kế đã thay đổi rất nhanh, nhưng thói quen của xưởng vẫn giữ nguyên — mỗi đề bài đều bắt đầu bằng những buổi trò chuyện sâu với nhà sáng lập, sau đó là các trang phác thảo bằng bút chì và mực tàu.',
          'Cảm ơn những khách hàng và đối tác đã tin tưởng để chúng tôi được sống trọn vẹn với nghề như một sứ mệnh nghệ thuật nhân văn.',
        ],
        en: [
          'On June 6, 2017, DOCMAC Design opened its doors around a simple conviction: every meaningful brand deserves an unmistakable voice of its own.',
          'Across years of evolving tools and industry trends, our ritual stays constant — unhurried conversation, followed by graphite and ink sketches on paper before a single pixel is placed.',
          'We remain grateful to every client and collaborator who trusts us to treat design as a humane, enduring craft.',
        ],
      },
      imageUrl: '/src/assets/docmac/traditional-art.jpg',
      published: true,
    },
  ],

  clients: [
    { id: 'c1', name: 'TRẦU VIỆT', sector: { vi: 'Văn hóa & Quà tặng', en: 'Heritage' }, style: 'serif' },
    { id: 'c2', name: 'VIGONUT’S', sector: { vi: 'Nông sản', en: 'Gourmet Food' }, style: 'caps' },
    { id: 'c3', name: 'FENICE', sector: { vi: 'Hospitality', en: 'Hospitality' }, style: 'serif' },
    { id: 'c4', name: 'HOA LONG JSC', sector: { vi: 'Kiến trúc & Đầu tư', en: 'Corporate' }, style: 'sans' },
    { id: 'c5', name: 'Nguyệt Kim', sector: { vi: 'Yến sào cao cấp', en: 'Wellness' }, style: 'italic' },
    { id: 'c6', name: 'HAIDILAO', sector: { vi: 'Ẩm thực', en: 'Dining' }, style: 'caps' },
    { id: 'c7', name: 'PAVET', sector: { vi: 'Thời trang', en: 'Fashion' }, style: 'caps' },
    { id: 'c8', name: 'MIKENCO', sector: { vi: 'Thời trang', en: 'Local Brand' }, style: 'sans' },
    { id: 'c9', name: 'MAYA d’Art', sector: { vi: 'Nghệ thuật', en: 'Art Maison' }, style: 'italic' },
    { id: 'c10', name: 'MOCHI', sector: { vi: 'Ẩm thực', en: 'Dining' }, style: 'serif' },
    { id: 'c11', name: 'Cubic Arch', sector: { vi: 'Kiến trúc', en: 'Architecture' }, style: 'sans' },
    { id: 'c12', name: 'STARTEK', sector: { vi: 'Doanh nghiệp', en: 'Enterprise' }, style: 'caps' },
    { id: 'c13', name: 'Sài Thành Coffee', sector: { vi: 'F&B', en: 'Coffeehouse' }, style: 'italic' },
  ],

  inquiries: [],
};

export const STUDIO_CONTACT = {
  companyVi: 'Công ty TNHH Thiết kế Độc Mác',
  companyEn: 'DOCMAC Design Co., Ltd.',
  founded: '06.06.2017',
  addressVi: '35 Lê Văn Huân, Phường Tân Bình, TP. Hồ Chí Minh',
  addressEn: '35 Le Van Huan, Tan Binh Ward, Ho Chi Minh City',
  phones: ['0908 942 208', '0966 667 515'],
  email: 'info@thietkedocmac.com',
  website: 'https://docmac.design',
  socials: [
    { label: 'Behance', href: 'https://www.behance.net/docmacdesign' },
    { label: 'Facebook', href: 'https://www.facebook.com/thietkeinandocmac' },
    { label: 'Instagram', href: 'https://www.instagram.com/khanh_designer/' },
    { label: 'TikTok', href: 'https://www.tiktok.com/@anhthietke' },
  ],
};
