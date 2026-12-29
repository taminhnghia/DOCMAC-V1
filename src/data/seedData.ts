import { StudioData } from '../types';

export const HERO_IMAGE = '/src/assets/images/hero_wabi_sabi_studio_1798559488828.jpg';

export const SEED_DATA: StudioData = {
  version: 1,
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
      year: '2025',
      location: { vi: 'TP. Hồ Chí Minh', en: 'Ho Chi Minh City' },
      category: 'packaging',
      disciplines: [
        { vi: 'Nhận diện thương hiệu', en: 'Brand Identity' },
        { vi: 'Bao bì mỹ thuật', en: 'Artisanal Packaging' },
        { vi: 'Minh họa vẽ tay', en: 'Hand-Drawn Illustration' },
      ],
      summary: {
        vi: 'Hệ thống nhận diện và hộp quà thủ công lấy cảm hứng từ nét đẹp têm trầu Việt Nam trên giấy dó dập chìm.',
        en: 'A heritage identity and handmade mulberry-paper gift box system rooted in Vietnamese betel-leaf craft.',
      },
      challenge: {
        vi: 'Đưa một biểu tượng văn hóa truyền thống vào bao bì quà tặng đương đại mà không rơi vào khuôn mẫu hoài cổ rườm rà.',
        en: 'Translate an iconic cultural ritual into contemporary luxury packaging without nostalgic clutter.',
      },
      approach: {
        vi: 'Độc Mác chọn giấy mỹ thuật nhuộm xám rêu trầm, ép chìm không màu họa tiết gân lá trầu vẽ tay và buộc dây gai thô theo tinh thần Wabi-Sabi.',
        en: 'DOCMAC specified deep sage-charcoal mulberry stock with blind-embossed botanical line work and raw hemp twine, celebrating tactile restraint.',
      },
      outcome: {
        vi: 'Bộ quà tặng được các nhà sưu tầm và đối tác doanh nghiệp lựa chọn làm tặng phẩm văn hóa dịp lễ Tết 2025.',
        en: 'Adopted as a flagship cultural corporate gift series across hospitality and diplomatic collections in 2025.',
      },
      imageUrl: '/src/assets/images/project_trau_viet_1798559489933.jpg',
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
        vi: 'Tổ hợp giải trí 3 tầng gồm quầy bar thép xước điêu khắc, nhà hàng Âu fine-dining và phòng lounge ấm áp.',
        en: 'A three-story hospitality destination anchored by a monolithic brushed stainless bar, fine dining, and moody smoked glass.',
      },
      challenge: {
        vi: 'Kết nối ba trải nghiệm khác biệt — cocktail bar, nhà hàng và lounge — trong một ngôn ngữ kiến trúc xuyên suốt và tĩnh tại.',
        en: 'Unify three distinct evening experiences under one cohesive, calm architectural material language.',
      },
      approach: {
        vi: 'Tường vữa khoáng tối màu đối thoại cùng quầy bar inox xước uốn cong, kết hợp vách kính sọc khói và dải sáng hắt hổ phách kín đáo.',
        en: 'Matte dark mineral plaster meets a curved brushed steel bar, fluted smoked glass partitions, and recessed warm amber linear grazing.',
      },
      outcome: {
        vi: 'Không gian hoàn thiện đúng tiến độ thi công, trở thành điểm hẹn cocktail và ẩm thực nổi bật ngay khi khai trương.',
        en: 'Delivered on schedule as a turnkey build, establishing a signature nocturnal landmark upon opening.',
      },
      imageUrl: '/src/assets/images/project_fenice_bar_1798559491013.jpg',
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
      category: 'packaging',
      disciplines: [
        { vi: 'Thiết kế bao bì', en: 'Packaging Design' },
        { vi: 'Tranh minh họa', en: 'Editorial Illustration' },
        { vi: 'Chỉ đạo nghệ thuật', en: 'Art Direction' },
      ],
      summary: {
        vi: 'Bộ lon giấy và túi kraft đựng hạt điều rang thủ công, điểm xuyết nét khắc gỗ lấy cảm hứng tranh dân gian Đông Hồ.',
        en: 'Matte paper canisters and folded kraft pouches featuring monochrome botanical motifs drawn from Đông Hồ woodblock traditions.',
      },
      challenge: {
        vi: 'Giúp nông sản Việt nổi bật trên kệ hàng quốc tế bằng ngôn ngữ đồ họa mộc mạc, bền vững và giàu bản sắc.',
        en: 'Elevate Vietnamese agricultural produce for international shelves through sustainable materials and authentic storytelling.',
      },
      approach: {
        vi: 'Loại bỏ lớp phủ nhựa bóng, sử dụng ống giấy định hình màu đá vôi cùng nét mực đen vẽ tay tối giản, để chất liệu giấy tự kể câu chuyện.',
        en: 'Eliminated glossy lamination in favor of raw limestone-toned paperboard and crisp hand-inked botanical line art.',
      },
      outcome: {
        vi: 'Mở rộng phân phối sang hệ thống cửa hàng đặc sản cao cấp và kênh quà tặng xuất khẩu.',
        en: 'Expanded placement across specialty gourmet retailers and export gift channels.',
      },
      imageUrl: '/src/assets/images/project_vigonut_cashew_1798559491020.jpg',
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
        vi: 'Văn phòng điều hành theo tinh thần Wabi-Sabi với gỗ tần bì sáng, vách mây tre đan và tường vữa vôi uốn cong đón nắng chiều.',
        en: 'An executive office shaped around quiet Wabi-Sabi calm: pale ash joinery, woven rattan screens, and curved limewash plaster.',
      },
      challenge: {
        vi: 'Chuyển hóa không gian làm việc doanh nghiệp thành nơi nuôi dưỡng sự tập trung, an tĩnh và cảm hứng sáng tạo bền bỉ.',
        en: 'Transform a conventional corporate office into a serene environment supporting deep focus and human warmth.',
      },
      approach: {
        vi: 'Tiết chế đồ trang trí, ưu tiên bảng màu trung tính của đá travertine, vải lanh thô, bình gốm thủ công và ánh sáng tự nhiên lọc qua rèm.',
        en: 'Stripped back visual noise, pairing travertine stone, raw linen drapery, ceramic vessels, and filtered daylight.',
      },
      outcome: {
        vi: 'Tạo nên chuẩn mực không gian làm việc giàu tính nhân văn và được nhiều đối tác kiến trúc đánh giá cao.',
        en: 'Set a calm benchmark for human-centered workspace design widely admired by visiting partners.',
      },
      imageUrl: '/src/assets/images/project_hoa_long_interior_1798559491632.jpg',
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
      category: 'packaging',
      disciplines: [
        { vi: 'Chiến lược thương hiệu', en: 'Brand Strategy' },
        { vi: 'Thiết kế hộp quà', en: 'Gift Box System' },
        { vi: 'Minh họa tinh tế', en: 'Fine-Line Illustration' },
      ],
      summary: {
        vi: 'Nhận diện và bao bì yến sào cao cấp tôn vinh sự thuần khiết bằng giấy trắng ngà dập chìm đường nét mây trời và thảo mộc.',
        en: 'Pure, quiet luxury packaging for heirloom bird’s nest crafted in matte ivory board with silver-grey debossed cloud contours.',
      },
      challenge: {
        vi: 'Khác biệt hóa khỏi lối thiết kế vàng đỏ phô trương thường thấy trên thị trường quà biếu sức khỏe.',
        en: 'Break away from ornate red-and-gold clichés common across traditional wellness gifting.',
      },
      approach: {
        vi: 'Sử dụng hộp cứng nắp rời trắng ngà, họa tiết vẽ nét mảnh gợi cảm giác bồng bềnh và lọ thủy tinh mờ mang phong thái phòng trưng bày.',
        en: 'Paired tactile ivory rigid board and delicate debossed ink contours with a minimalist frosted apothecary vessel.',
      },
      outcome: {
        vi: 'Khẳng định vị thế thanh lịch cho thương hiệu ngay từ dòng sản phẩm ra mắt đầu tiên.',
        en: 'Positioned the brand as an understated, contemporary gift icon from its inaugural release.',
      },
      imageUrl: '/src/assets/images/project_yen_sao_nguyet_kim_1798559493130.jpg',
      featured: true,
      aspect: 'landscape',
    },
    {
      id: 'proj-thuong-uyen-wine',
      slug: 'thuong-uyen-wine',
      index: '06',
      title: {
        vi: 'Thượng Uyển Wine',
        en: 'Thượng Uyển Wine',
      },
      client: 'Thượng Uyển',
      year: '2025',
      location: { vi: 'Hà Nội & TP.HCM', en: 'Hanoi & HCMC' },
      category: 'illustration',
      disciplines: [
        { vi: 'Bao bì rượu thủ công', en: 'Spirits Packaging' },
        { vi: 'Mỹ thuật truyền thống', en: 'Traditional Illustration' },
        { vi: 'Nhận diện thương hiệu', en: 'Brand Identity' },
      ],
      summary: {
        vi: 'Ấn phẩm bao bì rượu ứng dụng mỹ thuật vẽ tay cổ điển với hình tượng ánh trăng, mặt hồ và sóng nước tối giản.',
        en: 'Artisanal wine packaging uniting Vietnamese fine-art woodblock ink waves and poetic nocturnal symbolism.',
      },
      challenge: {
        vi: 'Dung hòa chiều sâu văn hóa phương Đông với thẩm mỹ đương đại của phân khúc rượu biếu tuyển chọn.',
        en: 'Balance Eastern poetic heritage with the restrained typography of collectible contemporary vintages.',
      },
      approach: {
        vi: 'Phác thảo toàn bộ họa tiết bằng bút mực trên giấy dó, quét độ phân giải cao và trình bày trên nền giấy đen than trầm lắng.',
        en: 'Hand-inked every illustration on traditional cotton paper before composing the label system against obsidian matte stock.',
      },
      outcome: {
        vi: 'Tạo nên bộ sưu tập phiên bản giới hạn đậm chất trưng bày nghệ thuật.',
        en: 'Produced a limited collectible release celebrated for its gallery-poster presence.',
      },
      imageUrl: '',
      plateVariant: 'wine-moon',
      platePalette: { bg: '#181817', fg: '#EAE6DD', accent: '#8F3424' },
      featured: true,
      aspect: 'landscape',
    },
    {
      id: 'proj-pavet-fashion',
      slug: 'pavet-local-fashion',
      index: '07',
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
        { vi: 'Nhãn mác & Lookbook', en: 'Tags & Lookbook' },
      ],
      summary: {
        vi: 'Thương hiệu thời trang nội địa mang thông điệp “Burn To Keep Warm” với cấu trúc chữ tối giản và chất liệu dệt mộc.',
        en: 'A Vietnamese independent label centered on the ethos “Burn To Keep Warm,” built with raw woven tags and architectural type.',
      },
      challenge: {
        vi: 'Truyền tải tinh thần ấm áp, bền vững mà vẫn sắc sảo và trẻ trung trên từng trang phục.',
        en: 'Communicate slow-fashion warmth without losing a sharp, editorial streetwear silhouette.',
      },
      approach: {
        vi: 'Thiết kế bộ chữ đơn sắc linh hoạt, nhãn vải thô khâu tay và hệ thống quy chuẩn hình ảnh giàu chiều sâu cảm xúc.',
        en: 'Built a monochrome typographic system, hand-stitched raw cotton labels, and atmospheric editorial photography direction.',
      },
      outcome: {
        vi: 'Tạo dựng bản sắc rõ nét trong cộng đồng yêu thời trang thiết kế tại TP.HCM.',
        en: 'Established a distinct cult following across Vietnam’s independent design fashion scene.',
      },
      imageUrl: '',
      plateVariant: 'fashion-loom',
      platePalette: { bg: '#2B2926', fg: '#F3F0E9', accent: '#8F3424' },
      featured: false,
      aspect: 'landscape',
    },
    {
      id: 'proj-nong-grill',
      slug: 'nong-farm-to-grill',
      index: '08',
      title: {
        vi: 'Nong — Farm to Grill',
        en: 'Nong — Farm to Grill',
      },
      client: 'Nong Hospitality',
      year: '2025',
      location: { vi: 'Đà Lạt', en: 'Da Lat' },
      category: 'branding',
      disciplines: [
        { vi: 'Nhận diện F&B', en: 'F&B Identity' },
        { vi: 'Thiết kế thực đơn', en: 'Menu Design' },
        { vi: 'Minh họa ẩm thực', en: 'Culinary Illustration' },
      ],
      summary: {
        vi: 'Hệ thống nhận diện ấm áp cho nhà hàng nướng nông sản, tôn vinh lửa than, rau củ hữu cơ và bàn ăn sum vầy.',
        en: 'Tactile culinary identity for a wood-fired farm-to-table restaurant honoring local harvests and open-hearth craft.',
      },
      challenge: {
        vi: 'Kể câu chuyện nguồn gốc nông trại một cách tự nhiên, chân thật mà không bị cảm giác đại trà.',
        en: 'Express agricultural provenance with sincerity and modern editorial elegance.',
      },
      approach: {
        vi: 'Kết hợp nét vẽ bút chì than, giấy kraft không tẩy trắng và kiểu chữ serif mềm mại mang hơi thở ẩm thực thủ công.',
        en: 'Combined charcoal sketches, unbleached paper menus, and warm serif typography rooted in artisanal dining.',
      },
      outcome: {
        vi: 'Giúp nhà hàng ghi dấu ấn ngay trong mùa cao điểm du lịch Đà Lạt.',
        en: 'Delivered a cohesive dining experience resonating strongly with local and visiting guests.',
      },
      imageUrl: '',
      plateVariant: 'farm-grain',
      platePalette: { bg: '#E7E2D8', fg: '#1D1C1A', accent: '#8F3424' },
      featured: false,
      aspect: 'landscape',
    },
    {
      id: 'proj-maya-maison',
      slug: 'maya-maison-dart',
      index: '09',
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
        { vi: 'Ấn phẩm triển lãm', en: 'Exhibition Print' },
      ],
      summary: {
        vi: 'Không gian trưng bày và lưu giữ nghệ thuật với hệ thống đồ họa mang tỷ lệ kiến trúc cổ điển châu Âu pha nét Á Đông.',
        en: 'An intimate art maison identity bridging classical architectural proportions with quiet Eastern poise.',
      },
      challenge: {
        vi: 'Thiết kế nhận diện lùi lại phía sau để nhường trọn ánh sáng cho tác phẩm của các nghệ sĩ.',
        en: 'Craft a visual frame refined enough to elevate curated artwork without ever competing with it.',
      },
      approach: {
        vi: 'Lưới typography khắt khe, khoảng trắng rộng và ấn phẩm in letterpress ép nổi thủ công.',
        en: 'Applied disciplined typographic grids, generous paper margins, and tactile letterpress invitations.',
      },
      outcome: {
        vi: 'Đồng hành cùng chuỗi triển lãm cá nhân và ra mắt bộ sưu tập nghệ thuật 2024–2025.',
        en: 'Anchored a year-long calendar of private exhibitions and collector monographs.',
      },
      imageUrl: '',
      plateVariant: 'maison-arch',
      platePalette: { bg: '#ECE8DF', fg: '#161514', accent: '#8F3424' },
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
      year: '2024',
      location: { vi: 'Hà Nội & TP.HCM', en: 'Hanoi & HCMC' },
      category: 'interior',
      disciplines: [
        { vi: 'Nội thất văn phòng', en: 'Office Interior' },
        { vi: 'Không gian bán lẻ', en: 'Retail Space' },
        { vi: 'Thi công nội thất', en: 'Construction' },
      ],
      summary: {
        vi: 'Thiết kế văn phòng và cửa hàng thời trang pha trộn chất công nghiệp thô mộc cùng năng lượng Pop-Art đương đại.',
        en: 'Flagship office and retail concept fusing raw industrial concrete grids with expressive contemporary flair.',
      },
      challenge: {
        vi: 'Tạo không gian vừa đủ nghiêm túc cho đội ngũ sáng tạo, vừa đủ mạnh mẽ để phản ánh DNA đường phố của thương hiệu.',
        en: 'Balance focused workspace functionality with the bold cultural pulse of a flagship fashion label.',
      },
      approach: {
        vi: 'Tổ chức mặt bằng mở, trần kỹ thuật để lộ sơn mờ cùng hệ kệ kim loại modul linh hoạt cho từng bộ sưu tập.',
        en: 'Designed open floor plates, matte exposed ceilings, and modular steel display structures.',
      },
      outcome: {
        vi: 'Tăng cường trải nghiệm nhận diện thực tế tại cả không gian làm việc và cửa hàng.',
        en: 'Elevated brand immersion for both studio teams and visiting retail clients.',
      },
      imageUrl: '',
      plateVariant: 'industrial-grid',
      platePalette: { bg: '#222220', fg: '#F0ECE4', accent: '#8F3424' },
      featured: false,
      aspect: 'landscape',
    },
    {
      id: 'proj-seventfloors-studio',
      slug: 'seventfloors-studio',
      index: '11',
      title: {
        vi: 'Seventfloors Studio',
        en: 'Seventfloors Studio',
      },
      client: 'Seventfloors',
      year: '2023',
      location: { vi: 'TP. Hồ Chí Minh', en: 'Ho Chi Minh City' },
      category: 'interior',
      disciplines: [
        { vi: 'Nội thất tối giản', en: 'Minimalist Interior' },
        { vi: 'Tối ưu ánh sáng', en: 'Daylight Planning' },
      ],
      summary: {
        vi: 'Studio chụp hình và sáng tạo tràn ngập ánh sáng tự nhiên với các mảng khối phẳng sạch sẽ và bề mặt đá mài.',
        en: 'A sunlit photography and creative studio sculpted with clean architectural planes and matte microcement floors.',
      },
      challenge: {
        vi: 'Tối ưu công năng linh hoạt cho nhiều bối cảnh sản xuất mà vẫn giữ được vẻ thanh thoát cố định.',
        en: 'Maximize adaptability for changing sets while preserving timeless calm in every corner.',
      },
      approach: {
        vi: 'Bảng màu đơn sắc ấm, vách ngăn di động tinh gọn và đường nét kiến trúc không chi tiết thừa.',
        en: 'Deployed a serene monochrome palette, concealed storage walls, and uncluttered geometric proportions.',
      },
      outcome: {
        vi: 'Trở thành địa điểm ghi hình yêu thích của nhiều thương hiệu thời trang và mỹ phẩm nội địa.',
        en: 'Became a sought-after shooting space for independent fashion and beauty labels.',
      },
      imageUrl: '',
      plateVariant: 'minimal-horizon',
      platePalette: { bg: '#DFDCD5', fg: '#151513', accent: '#8F3424' },
      featured: false,
      aspect: 'landscape',
    },
    {
      id: 'proj-mid-autumn-gifts',
      slug: 'mid-autumn-corporate-gifts',
      index: '12',
      title: {
        vi: 'Bộ Quà Tặng Trung Thu Vẽ Tay',
        en: 'Mid-Autumn Illustrated Gifts',
      },
      client: 'Corporate Collection',
      year: '2025',
      location: { vi: 'TP. Hồ Chí Minh', en: 'Ho Chi Minh City' },
      category: 'illustration',
      disciplines: [
        { vi: 'Minh họa nghệ thuật', en: 'Fine Illustration' },
        { vi: 'Thiết kế hộp quà', en: 'Seasonal Packaging' },
      ],
      summary: {
        vi: 'Tuyển tập hộp bánh Trung Thu vẽ tay kể lại ký ức đoàn viên qua ánh đèn lồng giấy và đường nét mộc mạc.',
        en: 'A bespoke Mid-Autumn gift box series rendered with delicate hand-drawn lantern motifs and warm tactile papers.',
      },
      challenge: {
        vi: 'Làm mới câu chuyện đêm rằm quen thuộc thành món quà đáng lưu giữ lâu dài sau mùa lễ hội.',
        en: 'Reimagine nostalgic reunion storytelling into keepsake packaging worthy of lingering beyond the season.',
      },
      approach: {
        vi: 'Minh họa thủ công từng chi tiết trên khổ lớn rồi tinh chỉnh ép nhũ mờ điểm xuyết tinh tế.',
        en: 'Illustrated large-format original artwork transferred with restrained matte foil and textured cotton wraps.',
      },
      outcome: {
        vi: 'Phục vụ thành công nhiều doanh nghiệp đối tác với số lượng phát hành giới hạn.',
        en: 'Delivered limited editions across multiple corporate gifting partners in 2025.',
      },
      imageUrl: '',
      plateVariant: 'autumn-lantern',
      platePalette: { bg: '#201B19', fg: '#F3EDE3', accent: '#8F3424' },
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
        vi: 'Wabi-Sabi không phải xu hướng, đó là cách chúng tôi giữ sự tĩnh tại trong thiết kế',
        en: 'Wabi-Sabi Is Not a Trend — It Is How We Hold Stillness in Design',
      },
      excerpt: {
        vi: 'Khi thị trường chạy đua với sự hoàn hảo công nghiệp, những bề mặt thô mộc và đường nét vẽ tay lại chạm đến cảm xúc lâu bền hơn.',
        en: 'In an era obsessed with industrial perfection, raw materials and hand-drawn imperfections carry deeper emotional permanence.',
      },
      content: {
        vi: [
          'Tại xưởng Độc Mác ở Tân Bình, buổi sáng thường bắt đầu bằng tiếng bút mực trượt trên giấy dó và ánh nắng xiên qua mảng tường vữa vôi chưa từng được sơn bóng. Với chúng tôi, Wabi-Sabi chưa bao giờ là một nhãn dán thẩm mỹ để chạy theo trào lưu.',
          'Trong hơn 8 năm đồng hành cùng các thương hiệu ẩm thực, nông sản, thời trang và không gian kiến trúc, chúng tôi nhận ra khách hàng ngày càng khao khát sự chân thật. Một chiếc hộp giấy không cần ép kim dày đặc — chỉ cần thớ giấy có hồn, một nếp dập chìm vừa đủ và câu chuyện xuất xứ được kể bằng tất cả sự tôn trọng.',
          'Áp dụng Wabi-Sabi vào thương mại không có nghĩa là tùy tiện hay thiếu chỉnh chu. Trái lại, nó đòi hỏi kỷ luật thị giác khắt khe hơn: biết khi nào nên dừng lại, bỏ bớt một chi tiết thừa và để khoảng trắng tự lên tiếng.',
        ],
        en: [
          'Inside our Tân Bình studio, mornings begin quietly — black ink moving across textured cotton paper as slanted daylight crosses raw limewash plaster. For DOCMAC, Wabi-Sabi has never been a stylistic filter to borrow for a season.',
          'Across eight years building brand identities, packaging, and architectural spaces, we have seen audiences grow tired of sterile perfection. A gift box rarely needs excessive foil; it needs honest fibers, restrained blind debossing, and a story rooted in human craft.',
          'Practicing Wabi-Sabi in commercial work requires stricter discipline, not less. It asks us to edit ruthlessly, remove unnecessary decoration, and trust calm negative space to hold the viewer’s attention.',
        ],
      },
      imageUrl: '/src/assets/images/project_hoa_long_interior_1798559491632.jpg',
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
        vi: 'Từ tranh Đông Hồ đến hộp hạt điều Vigonut’s: Khi di sản bước lên kệ hàng hiện đại',
        en: 'From Đông Hồ Woodblocks to Vigonut’s: Bringing Heritage to Modern Shelves',
      },
      excerpt: {
        vi: 'Cách đội ngũ minh họa Độc Mác chuyển hóa tinh thần mỹ thuật dân gian thành hệ thống bao bì tối giản đủ sức đi xa ra thế giới.',
        en: 'How our illustration desk translated traditional Vietnamese folk motifs into a calm, export-ready packaging system.',
      },
      content: {
        vi: [
          'Khi bắt tay vào dự án bao bì hạt điều Vigonut’s, câu hỏi đầu tiên chúng tôi đặt ra không phải là “màu nào bắt mắt nhất”, mà là “nét nào thực sự thuộc về đất và người Việt Nam”.',
          'Thay vì sao chép nguyên bản một bức tranh dân gian lên nhãn hộp, chúng tôi nghiên cứu nhịp điệu đường nét khắc gỗ, cách bố cục mảng đặc – rỗng và tinh thần mộc mạc của mực in tự nhiên. Từ đó, từng nhánh thảo mộc và biểu tượng văn hóa được vẽ lại hoàn toàn bằng tay với tiết chế tối đa.',
          'Khi đặt trên thân lon giấy mờ không tẩy trắng, nét mực đen giản dị bỗng trở nên sang trọng và bền vững. Bao bì không còn là lớp vỏ để bỏ đi — nó trở thành một ấn phẩm nhỏ người mua muốn giữ lại trên bàn.',
        ],
        en: [
          'When we opened the Vigonut’s packaging brief, our first question was not which color pops loudest on a supermarket aisle — it was which line genuinely belongs to Vietnamese soil and craft.',
          'Rather than pasting folk paintings wholesale onto a box, we studied woodblock carving rhythms, ink density, and the generous negative space of traditional prints. Each botanical detail was then redrawn by hand in stripped-back monochrome.',
          'Printed against unbleached limestone paper canisters, modest ink strokes feel quiet, timeless, and worthy of keeping long after the last nut is shared.',
        ],
      },
      imageUrl: '/src/assets/images/project_vigonut_cashew_1798559491020.jpg',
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
        vi: 'Đối thoại giữa thép xước, kính khói và bóng tối tại tổ hợp Fenice Bar',
        en: 'A Dialogue of Brushed Steel, Smoked Glass, and Shadow at Fenice Bar',
      },
      excerpt: {
        vi: 'Ghi chép quá trình thiết kế và thi công trọn gói ba tầng không gian ẩm thực – giải trí với ánh sáng được tiết chế tối đa.',
        en: 'Field notes from designing and building a three-story hospitality complex where restraint in lighting shapes the entire atmosphere.',
      },
      content: {
        vi: [
          'Trong thiết kế không gian về đêm, sai lầm phổ biến nhất là chiếu quá nhiều ánh sáng để cố phô diễn vật liệu. Với Fenice Bar, chúng tôi đi theo hướng ngược lại: giữ phần lớn không gian trong vùng tối dịu mắt và chỉ dẫn hướng bằng một đường sáng mảnh duy nhất ôm lấy quầy bar.',
          'Bề mặt thép không gỉ đánh xước thủ công tạo ra độ phản chiếu mềm, không gắt. Khi kết hợp cùng vách kính sọc màu khói và tường vữa khoáng sẫm màu, từng chuyển động của ly rượu và người pha chế trở thành tâm điểm sân khấu tự nhiên.',
          'Đó cũng là cách Độc Mác tiếp cận kiến trúc thương mại: công trình không cần ồn ào để gây ấn tượng; sự tinh tế nằm ở cảm giác thoải mái khi bạn ngồi lại lâu hơn dự định.',
        ],
        en: [
          'In nocturnal hospitality design, the most common mistake is over-lighting every surface to prove its cost. At Fenice Bar, we reversed the rule: most of the room stays wrapped in restful shadow while one recessed amber contour traces the counter.',
          'Hand-brushed stainless steel diffuses light gently without harsh glare. Paired with fluted smoked glass and dark mineral plaster, every gesture behind the bar becomes quiet theater.',
          'That is how DOCMAC approaches commercial architecture — spaces never need to shout to linger in memory. Craft lives in how calmly a guest settles into their seat.',
        ],
      },
      imageUrl: '/src/assets/images/project_fenice_bar_1798559491013.jpg',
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
        vi: 'Từ 06/06/2017: Tám năm kiên định với tinh thần thiết kế thủ công và bền vững',
        en: 'Since June 2017: Eight Years Committed to Hand-Crafted, Enduring Design',
      },
      excerpt: {
        vi: 'Nhìn lại chặng đường hơn một trăm dự án lớn nhỏ và lý do Độc Mác vẫn vẽ phác thảo bằng tay trước khi mở máy tính.',
        en: 'Reflecting on over a hundred collaborations and why every DOCMAC project still begins on paper before touching a screen.',
      },
      content: {
        vi: [
          'Ngày 06/06/2017, Công ty TNHH Thiết kế Độc Mác chính thức ra đời với niềm tin giản dị: mỗi thương hiệu đều xứng đáng có một bản sắc riêng không pha trộn.',
          'Hơn tám năm đi qua nhiều biến động của thị trường, công cụ thiết kế đã thay đổi rất nhanh, nhưng thói quen của xưởng vẫn giữ nguyên — mỗi đề bài đều bắt đầu bằng những buổi trò chuyện sâu với nhà sáng lập, sau đó là các trang phác thảo bằng bút chì và mực tàu.',
          'Cảm ơn những khách hàng và đối tác đã tin tưởng để chúng tôi được sống trọn vẹn với nghề như một sứ mệnh nghệ thuật nhân văn.',
        ],
        en: [
          'On June 6, 2017, DOCMAC Design opened its doors around a simple conviction: every meaningful brand deserves an unmistakable voice of its own.',
          'Over eight years of changing tools and industry trends, our ritual has stayed remarkably constant — every brief opens with unhurried conversation, followed by graphite and ink sketches on paper before a single pixel is placed.',
          'We remain grateful to every client and collaborator who trusts us to treat design as a humane, enduring craft.',
        ],
      },
      imageUrl: '/src/assets/images/project_trau_viet_1798559489933.jpg',
      published: true,
    },
  ],

  clients: [
    { id: 'c1', name: 'TRẦU VIỆT', sector: { vi: 'Văn hóa & Quà tặng', en: 'Heritage' }, style: 'serif' },
    { id: 'c2', name: 'VIGONUT’S', sector: { vi: 'Nông sản', en: 'Gourmet Food' }, style: 'caps' },
    { id: 'c3', name: 'FENICE', sector: { vi: 'Hospitality', en: 'Hospitality' }, style: 'serif' },
    { id: 'c4', name: 'HOA LONG JSC', sector: { vi: 'Kiến trúc & Đầu tư', en: 'Corporate' }, style: 'sans' },
    { id: 'c5', name: 'Nguyệt Kim', sector: { vi: 'Yến sào cao cấp', en: 'Wellness' }, style: 'italic' },
    { id: 'c6', name: 'PAVET', sector: { vi: 'Thời trang', en: 'Fashion' }, style: 'caps' },
    { id: 'c7', name: 'MIKENCO', sector: { vi: 'Thời trang', en: 'Local Brand' }, style: 'sans' },
    { id: 'c8', name: 'MAYA d’Art', sector: { vi: 'Nghệ thuật', en: 'Art Maison' }, style: 'italic' },
    { id: 'c9', name: 'MOCHI', sector: { vi: 'Ẩm thực', en: 'Dining' }, style: 'serif' },
    { id: 'c10', name: 'Cubic Arch', sector: { vi: 'Kiến trúc', en: 'Architecture' }, style: 'sans' },
    { id: 'c11', name: 'STARTEK', sector: { vi: 'Doanh nghiệp', en: 'Enterprise' }, style: 'caps' },
    { id: 'c12', name: 'Sài Thành Coffee', sector: { vi: 'F&B', en: 'Coffeehouse' }, style: 'italic' },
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
    { label: 'Instagram', href: 'https://docmac.design' },
    { label: 'Behance', href: 'https://docmac.design' },
    { label: 'Facebook', href: 'https://docmac.design' },
  ],
};
