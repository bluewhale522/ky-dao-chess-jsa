/* ==========================================================================
   js/chess-data.js — Kho dữ liệu Cờ Vua chuẩn xác (Mảng & Object — JSA Buổi 4)
   Chủ đề: Khai cuộc, Thế cờ chiến thuật, Lịch sử & Năm ra đời, Sự thật thú vị
   ========================================================================== */

window.CHESS_DATA = {
  // 1. THƯ VIỆN KHAI CUỘC (CÓ CHUỖI NƯỚC ĐI TỪNG BƯỚC)
  openings: [
    {
      id: 'italian-game',
      eco: 'C50',
      name: 'Khai cuộc Ý (Italian Game)',
      side: 'Trắng',
      level: 'Cơ bản',
      style: 'Kiểm soát trung tâm & Tấn công ô f7',
      movesText: '1.e4 e5 2.Nf3 Nc6 3.Bc4 Bc5',
      originYear: 'Thế kỷ XVI (ghi chép sớm nhất ~1512)',
      summary: 'Một trong những khai cuộc lâu đời và trực diện nhất lịch sử cờ vua. Trắng phát triển Tượng lên c4 nhằm nhắm thẳng vào điểm yếu f7 của Đen ngay từ nước thứ 3.',
      keyIdeas: [
        'Chiếm lĩnh trung tâm nhanh với Tốt e4 và Mã f3.',
        'Đặt Tượng c4 gây áp lực lên ô f7 — ô duy nhất chỉ có Vua Đen bảo vệ ở đầu ván.',
        'Chuẩn bị nhập thành cánh Vua sớm để đưa Xe vào cuộc chiến trung tâm.'
      ],
      famousPlayer: 'Gioachino Greco (thế kỷ XVII) & Magnus Carlsen (hiện đại)',
      steps: [
        { move: 'Bàn cờ ban đầu', fen: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR', hl: [], note: 'Cả hai bên sẵn sàng tranh giành 4 ô trung tâm d4, d5, e4, e5.' },
        { move: '1. e4', fen: 'rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR', hl: ['e2', 'e4'], note: 'Trắng mở đường cho Hậu và Tượng ô sáng, đồng thời kiểm soát ô d5.' },
        { move: '1... e5', fen: 'rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR', hl: ['e7', 'e5'], note: 'Đen đáp trả đối xứng, không nhường không gian trung tâm.' },
        { move: '2. Nf3', fen: 'rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R', hl: ['g1', 'f3'], note: 'Phát triển Mã vào ô tích cực nhất và tấn công ngay Tốt e5 của Đen.' },
        { move: '2... Nc6', fen: 'r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R', hl: ['b8', 'c6'], note: 'Đen bảo vệ Tốt e5 đồng thời phát triển quân nhẹ.' },
        { move: '3. Bc4', fen: 'r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R', hl: ['f1', 'c4'], target: ['f7'], note: 'Nước định hình Khai cuộc Ý: Tượng c4 chiếu tia trực diện vào điểm yếu f7.' },
        { move: '3... Bc5', fen: 'r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQK2R', hl: ['f8', 'c5'], note: 'Biến Giuoco Piano ("Ván cờ êm đềm"): Đen phát triển Tượng đối ứng, sẵn sàng nhập thành.' }
      ]
    },
    {
      id: 'sicilian-defense',
      eco: 'B20',
      name: 'Phòng thủ Sicilia (Sicilian Defense)',
      side: 'Đen',
      level: 'Trung cấp',
      style: 'Phản công bất đối xứng, sắc bén',
      movesText: '1.e4 c5 2.Nf3 d6 3.d4 cxd4 4.Nxd4',
      originYear: 'Năm 1594 (Pietro Carrera, đảo Sicilia)',
      summary: 'Vũ khí phản công phổ biến nhất của bên Đen trước 1.e4 ở cấp độ Đại kiện tướng. Thay vì đối xứng, Đen dùng Tốt cánh c đổi lấy Tốt trung tâm d của Trắng.',
      keyIdeas: [
        'Tạo thế trận bất đối xứng ngay nước đầu tiên để chơi thắng thay vì cầu hòa.',
        'Đổi Tốt c lấy Tốt d của Trắng giúp Đen có ưu thế 2 Tốt trung tâm so với 1.',
        'Mở cột nửa mở c cho Xe Đen phản công bên cánh Hậu.'
      ],
      famousPlayer: 'Bobby Fischer & Garry Kasparov',
      steps: [
        { move: 'Bàn cờ ban đầu', fen: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR', hl: [], note: 'Thế trận khởi đầu trước khi Đen phá vỡ tính đối xứng.' },
        { move: '1. e4', fen: 'rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR', hl: ['e2', 'e4'], note: 'Trắng đẩy Tốt Vua hai ô chiếm trung tâm.' },
        { move: '1... c5', fen: 'rnbqkbnr/pp1ppppp/8/2p5/4P3/8/PPPP1PPP/RNBQKBNR', hl: ['c7', 'c5'], note: 'Phòng thủ Sicilia: Đen kiểm soát ô d4 bằng Tốt cánh, sẵn sàng phản công.' },
        { move: '2. Nf3', fen: 'rnbqkbnr/pp1ppppp/8/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R', hl: ['g1', 'f3'], note: 'Trắng phát triển Mã chuẩn bị đẩy Tốt d4 mở toang trung tâm.' },
        { move: '2... d6', fen: 'rnbqkbnr/pp2pppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R', hl: ['d7', 'd6'], note: 'Đen ngăn Trắng đẩy e5 và mở đường cho Tượng ô sáng c8.' },
        { move: '3. d4', fen: 'rnbqkbnr/pp2pppp/3p4/2p5/3PP3/5N2/PPP2PPP/RNBQKB1R', hl: ['d2', 'd4'], note: 'Biến Sicilia Mở: Trắng chấp nhận đổi Tốt để giành lợi thế phát triển quân.' },
        { move: '3... cxd4', fen: 'rnbqkbnr/pp2pppp/3p4/8/3pP3/5N2/PPP2PPP/RNBQKB1R', hl: ['c5', 'd4'], note: 'Đen đổi thành công Tốt cánh lấy Tốt trung tâm của Trắng.' },
        { move: '4. Nxd4', fen: 'rnbqkbnr/pp2pppp/3p4/8/3NP3/8/PPP2PPP/RNBQKB1R', hl: ['f3', 'd4'], note: 'Mã Trắng đứng vững ở trung tâm, mở ra cuộc đấu chiến thuật căng thẳng.' }
      ]
    },
    {
      id: 'ruy-lopez',
      eco: 'C60',
      name: 'Khai cuộc Tây Ban Nha (Ruy Lopez)',
      side: 'Trắng',
      level: 'Trung cấp',
      style: 'Chiến lược sâu, gây sức ép bền bỉ',
      movesText: '1.e4 e5 2.Nf3 Nc6 3.Bb5 a6 4.Ba4',
      originYear: 'Năm 1561 (linh mục Ruy López de Segura)',
      summary: 'Được xem là "phép thử lớn" của cờ vua cổ điển. Tượng Trắng lên b5 gián tiếp đe dọa Tốt e5 thông qua việc gây sức ép lên quân Mã bảo vệ c6.',
      keyIdeas: [
        'Tạo áp lực chiến lược dài hạn lên cấu trúc Tốt trung tâm của Đen.',
        'Tránh ăn ngay Mã c6 nếu chưa có lợi; lùi Tượng về a4 giữ đường chéo dài.',
        'Chuẩn bị nhập thành, đẩy c3 và d4 để lập pháo đài trung tâm vững chắc.'
      ],
      famousPlayer: 'Ruy López de Segura & Anatoly Karpov',
      steps: [
        { move: 'Bàn cờ ban đầu', fen: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR', hl: [], note: 'Khởi đầu của khai cuộc chiến lược kinh điển.' },
        { move: '1. e4 e5', fen: 'rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR', hl: ['e7', 'e5'], note: 'Hai bên cùng tranh chiếm trực diện trung tâm.' },
        { move: '2. Nf3 Nc6', fen: 'r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R', hl: ['b8', 'c6'], note: 'Mã Đen lên c6 làm nhiệm vụ bảo vệ Tốt e5.' },
        { move: '3. Bb5', fen: 'r1bqkbnr/pppp1ppp/2n5/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R', hl: ['f1', 'b5'], target: ['c6'], note: 'Nước đặc trưng Ruy Lopez: nhắm vào quân bảo vệ c6 của Đen.' },
        { move: '3... a6', fen: 'r1bqkbnr/1ppp1ppp/p1n5/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R', hl: ['a7', 'a6'], note: 'Phòng thủ Morphy — câu trả lời phổ biến nhất buộc Tượng Trắng quyết định.' },
        { move: '4. Ba4', fen: 'r1bqkbnr/1ppp1ppp/p1n5/4p3/B3P3/5N2/PPPP1PPP/RNBQK2R', hl: ['b5', 'a4'], note: 'Trắng giữ cặp Tượng và tiếp tục duy trì sức ép tinh tế lên cánh Hậu.' }
      ]
    },
    {
      id: 'queens-gambit',
      eco: 'D06',
      name: 'Gambit Hậu (Queen\'s Gambit)',
      side: 'Trắng',
      level: 'Cơ bản',
      style: 'Kiểm soát không gian & Trung tâm vững chắc',
      movesText: '1.d4 d5 2.c4 e6 3.Nc3 Nf6',
      originYear: 'Năm 1490 (bản thảo Göttingen)',
      summary: 'Dù mang tên "Gambit" (thí quân), Trắng thực chất không mất Tốt thật vì Đen không thể giữ mãi Tốt c4. Đây là trụ cột của mọi hệ thống chơi 1.d4.',
      keyIdeas: [
        'Dùng Tốt c4 tấn công Tốt trung tâm d5 của Đen từ cánh.',
        'Nếu Đen ăn dxc4 (Gambit Hậu Chấp nhận), Trắng dễ dàng lập trung tâm e4–d4 mạnh mẽ.',
        'Nếu Đen giữ d5 bằng 2...e6 (Từ chối), thế trận thiên về điều quân chặt chẽ.'
      ],
      famousPlayer: 'Alexander Alekhine & José Raúl Capablanca',
      steps: [
        { move: 'Bàn cờ ban đầu', fen: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR', hl: [], note: 'Chuẩn bị mở cờ bằng Tốt cánh Hậu d4.' },
        { move: '1. d4', fen: 'rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR', hl: ['d2', 'd4'], note: 'Tốt d4 được Hậu bảo vệ sẵn nên cực kỳ chắc chắn.' },
        { move: '1... d5', fen: 'rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR', hl: ['d7', 'd5'], note: 'Đen chặn không cho Trắng đẩy e4 tự do.' },
        { move: '2. c4', fen: 'rnbqkbnr/ppp1pppp/8/3p4/2PP4/8/PP2PPPP/RNBQKBNR', hl: ['c2', 'c4'], target: ['d5'], note: 'Gambit Hậu: Trắng mời đổi Tốt cánh c lấy Tốt trung tâm d5.' },
        { move: '2... e6', fen: 'rnbqkbnr/ppp2ppp/4p3/3p4/2PP4/8/PP2PPPP/RNBQKBNR', hl: ['e7', 'e6'], note: 'Gambit Hậu Từ chối (QGD): Đen củng cố vững chắc ô d5.' },
        { move: '3. Nc3 Nf6', fen: 'rnbqkb1r/ppp2ppp/4pn2/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR', hl: ['g8', 'f6'], note: 'Cả hai bên cùng tăng cường sức nặng vào khu vực trung tâm.' }
      ]
    },
    {
      id: 'french-defense',
      eco: 'C00',
      name: 'Phòng thủ Pháp (French Defense)',
      side: 'Đen',
      level: 'Trung cấp',
      style: 'Phòng ngự kiên cố & Phản công chuỗi Tốt',
      movesText: '1.e4 e6 2.d4 d5 3.Nc3',
      originYear: 'Năm 1834 (trận thư tín Paris thắng London)',
      summary: 'Tên khai cuộc bắt nguồn từ chiến thắng vang dội của nhóm kỳ thủ Paris trước London năm 1834. Đen dựng chuỗi Tốt e6–d5 chắc chắn rồi dùng c5 công phá trung tâm Trắng.',
      keyIdeas: [
        'Chuẩn bị nước 2...d5 có hậu thuẫn từ Tốt e6 để thách thức ngay Tốt e4.',
        'Đánh đổi Tượng ô sáng c8 hơi bí lúc đầu để lấy cấu trúc phòng ngự rất khó xuyên thủng.',
        'Kế hoạch phản công cốt lõi của Đen luôn là đòn đẩy Tốt ...c5 đánh vào chân chuỗi Tốt d4.'
      ],
      famousPlayer: 'Mikhail Botvinnik & Viktor Korchnoi',
      steps: [
        { move: 'Bàn cờ ban đầu', fen: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR', hl: [], note: 'Chuẩn bị xây dựng hệ thống chuỗi Tốt bền bỉ.' },
        { move: '1. e4', fen: 'rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR', hl: ['e2', 'e4'], note: 'Trắng mở cờ bằng nước phổ biến nhất.' },
        { move: '1... e6', fen: 'rnbqkbnr/pppp1ppp/4p3/8/4P3/8/PPPP1PPP/RNBQKBNR', hl: ['e7', 'e6'], note: 'Đen điềm tĩnh chuẩn bị cho nước tiến Tốt d5.' },
        { move: '2. d4', fen: 'rnbqkbnr/pppp1ppp/4p3/8/3PP3/8/PPP2PPP/RNBQKBNR', hl: ['d2', 'd4'], note: 'Trắng chiếm trọn cặp Tốt trung tâm d4–e4.' },
        { move: '2... d5', fen: 'rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/8/PPP2PPP/RNBQKBNR', hl: ['d7', 'd5'], target: ['e4'], note: 'Đen lập tức chất vấn Tốt e4 của Trắng.' },
        { move: '3. Nc3', fen: 'rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/2N5/PPP2PPP/R1BQKBNR', hl: ['b1', 'c3'], note: 'Biến Cổ điển: Trắng bảo vệ e4 bằng cách phát triển Mã tự nhiên.' }
      ]
    },
    {
      id: 'london-system',
      eco: 'D02',
      name: 'Hệ thống London (London System)',
      side: 'Trắng',
      level: 'Cơ bản',
      style: 'Hệ thống chắc chắn, ít phải thuộc biến',
      movesText: '1.d4 d5 2.Bf4 Nf6 3.e3',
      originYear: 'Phổ biến từ Giải London 1922',
      summary: 'Hệ thống khai cuộc cực kỳ thực dụng: Trắng đưa Tượng ô đen ra f4 trước khi đóng chuỗi Tốt kim tự tháp c3–d4–e3, chống chịu tốt trước hầu hết cách đáp trả của Đen.',
      keyIdeas: [
        'Phát triển Tượng c1 ra ngoài chuỗi Tốt (Bf4) trước khi đi e3.',
        'Dựng khối Tốt tam giác c3–d4–e3 cực kỳ vững vàng bảo vệ trung tâm.',
        'Phù hợp cho người mới lẫn đại kiện tướng muốn tránh các biến lý thuyết dài dòng.'
      ],
      famousPlayer: 'Gata Kamsky & Ding Liren (dùng tại Chung kết Thế giới 2023)',
      steps: [
        { move: 'Bàn cờ ban đầu', fen: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR', hl: [], note: 'Lối chơi hệ thống dễ nắm bắt và an toàn.' },
        { move: '1. d4 d5', fen: 'rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR', hl: ['d7', 'd5'], note: 'Hai bên đặt Tốt đối mặt ở cột d.' },
        { move: '2. Bf4', fen: 'rnbqkbnr/ppp1pppp/8/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR', hl: ['c1', 'f4'], note: 'Nước khóa của Hệ thống London: Tượng sớm kiểm soát đường chéo h2–b8.' },
        { move: '2... Nf6', fen: 'rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR', hl: ['g8', 'f6'], note: 'Đen phát triển Mã kiểm soát ô e4.' },
        { move: '3. e3', fen: 'rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/4P3/PPP2PPP/RN1QKBNR', hl: ['e2', 'e3'], note: 'Củng cố trung tâm và mở đường cho Tượng ô sáng f1.' }
      ]
    }
  ],

  // 2. NGÂN HÀNG CÂU HỎI TRẮC NGHIỆM (20 CÂU — ĐỦ 4 CHỦ ĐỀ THEO YÊU CẦU)
  questions: [
    // --- CHỦ ĐỀ 1: THẾ CỜ & CHIẾN THUẬT (tactics) ---
    {
      id: 'q-tac-1',
      category: 'tactics',
      categoryLabel: 'Thế cờ & Chiến thuật',
      difficulty: 'Cơ bản',
      fen: 'r1bqkb1r/pppp1ppp/2n2n2/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR',
      highlight: ['h5', 'c4'],
      target: ['f7'],
      boardNote: 'Lượt Trắng đi — Tìm nước chiếu hết trong 1 nước',
      question: 'Trong thế cờ "Chiếu hết của Học giả" (Scholar\'s Mate) quen thuộc này, Trắng đi nước nào để chiếu hết ngay lập tức?',
      options: ['Qxf7#', 'Bxf7+', 'Qxe5+', 'Nf3'],
      answer: 0,
      explanation: 'Chính xác là Qxf7#! Hậu Trắng ăn Tốt f7 có Tượng c4 bảo vệ phía sau nên Vua Đen không thể ăn Hậu và cũng hết ô chạy. Nếu đi Bxf7+, Vua Đen chỉ cần chạy sang e7.'
    },
    {
      id: 'q-tac-2',
      category: 'tactics',
      categoryLabel: 'Thế cờ & Chiến thuật',
      difficulty: 'Cơ bản',
      fen: '6k1/5ppp/8/8/8/8/5PPP/4R1K1',
      highlight: ['e1'],
      target: ['e8'],
      boardNote: 'Lượt Trắng đi — Đòn chiếu hết hàng cuối',
      question: 'Vua Đen đang bị kẹt sau bức tường 3 quân Tốt của chính mình. Nước đi nào tạo ra đòn "Chiếu hết hàng cuối" (Back-Rank Mate)?',
      options: ['Re7', 'Re8#', 'Kf1', 'h4'],
      answer: 1,
      explanation: 'Re8# là chiếu hết hàng cuối kinh điển! Vì 3 Tốt f7, g7, h7 tự bịt kín đường thoát của Vua Đen ở hàng 7, Xe Trắng xuống hàng 8 kết thúc ván cờ ngay lập tức.'
    },
    {
      id: 'q-tac-3',
      category: 'tactics',
      categoryLabel: 'Thế cờ & Chiến thuật',
      difficulty: 'Trung cấp',
      fen: '6k1/3q1p1p/8/8/4N3/8/5PPP/6K1',
      highlight: ['e4'],
      target: ['f6'],
      boardNote: 'Lượt Trắng đi — Tìm đòn chĩa đôi (Royal Fork)',
      question: 'Trắng đang kém hẳn một quân Hậu, nhưng có một nước nhảy Mã đảo ngược tình thế (Royal Fork). Đó là nước nào?',
      options: ['Nc5', 'Nd6', 'Nf6+', 'Ng5'],
      answer: 2,
      explanation: 'Nf6+! Quân Mã từ f6 vừa chiếu Vua Đen ở g8, vừa tấn công trực tiếp Hậu Đen ở d7. Vì không có quân Đen nào ăn được ô f6, Vua Đen buộc phải chạy và mất Hậu ở nước sau.'
    },
    {
      id: 'q-tac-4',
      category: 'tactics',
      categoryLabel: 'Thế cờ & Chiến thuật',
      difficulty: 'Trung cấp',
      fen: '6rk/6pp/8/4N3/8/8/5PPP/6K1',
      highlight: ['e5'],
      target: ['f7'],
      boardNote: 'Lượt Trắng đi — Thế cờ Chiếu hết nghẹt',
      question: 'Quan sát Vua Đen ở h8 bị bao vây hoàn toàn bởi chính quân mình (Xe g8, Tốt g7 và h7). Nước nào tạo ra thế "Chiếu hết nghẹt" (Smothered Mate)?',
      options: ['Ng6+', 'Nf7#', 'Nd7', 'Nc6'],
      answer: 1,
      explanation: 'Nf7# là Chiếu hết nghẹt mẫu mực! Quân Mã là quân duy nhất nhảy qua đầu quân khác được. Vua Đen bị chính Xe và Tốt của mình khóa chặt nên không thể thoát chiếu.'
    },
    {
      id: 'q-tac-5',
      category: 'tactics',
      categoryLabel: 'Thế cờ & Chiến thuật',
      difficulty: 'Nâng cao',
      fen: '4kb1r/p2n1ppp/4q3/4p1B1/4P3/1Q6/PPP2PPP/2KR4',
      highlight: ['b3', 'd1'],
      target: ['b8'],
      boardNote: 'Ván cờ Nhà hát Opera (Paul Morphy, 1858) — Lượt Trắng',
      question: 'Trong ván cờ bất hủ tại Nhà hát Opera Paris năm 1858, thiên tài Paul Morphy đã thí quân ngoạn mục bằng nước đi nào để ép chiếu hết ở nước sau?',
      options: ['Qxe6+', 'Qb8+!', 'Rd8#', 'Bxd8'],
      answer: 1,
      explanation: '16.Qb8+! là một trong những nước thí Hậu đẹp nhất lịch sử cờ vua. Đen buộc phải đi 16...Nxb8 (vì Mã d7 trước đó bị ghim bởi Xe d1), mở toang đường cho 17.Rd8# chiếu hết nhờ Tượng g5 bảo vệ!'
    },
    {
      id: 'q-tac-6',
      category: 'tactics',
      categoryLabel: 'Thế cờ & Chiến thuật',
      difficulty: 'Cơ bản',
      fen: 'rnbqkbnr/pppp1ppp/8/4p3/6P1/5P2/PPPPP2P/RNBQKBNR',
      highlight: ['g2', 'g4'],
      target: ['h4'],
      boardNote: 'Lượt Đen đi — Chiếu hết nhanh nhất trong cờ vua',
      question: 'Trắng vừa mắc sai lầm nghiêm trọng (1.f3 e5 2.g4) làm hở toang đường chéo e1–h4. Đen kết thúc ván cờ ngay ở nước thứ 2 bằng nước nào?',
      options: ['Bb4+', 'Qh4#', 'Qf6', 'Bc5'],
      answer: 1,
      explanation: '2...Qh4# là "Chiếu hết của Kẻ ngốc" (Fool\'s Mate) — ván cờ ngắn nhất có thể trong cờ vua, kết thúc chỉ sau đúng 2 nước đi của mỗi bên!'
    },

    // --- CHỦ ĐỀ 2: KHAI CUỘC (openings) ---
    {
      id: 'q-op-1',
      category: 'openings',
      categoryLabel: 'Khai cuộc',
      difficulty: 'Cơ bản',
      fen: 'r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R',
      highlight: ['f1', 'c4'],
      target: ['f7'],
      boardNote: 'Thế cờ sau 1.e4 e5 2.Nf3 Nc6 3.Bc4',
      question: 'Chuỗi nước đi 1.e4 e5 2.Nf3 Nc6 3.Bc4 là tên gọi của khai cuộc kinh điển nào?',
      options: ['Khai cuộc Tây Ban Nha (Ruy Lopez)', 'Khai cuộc Ý (Italian Game)', 'Phòng thủ Sicilia (Sicilian Defense)', 'Khai cuộc Scotland (Scotch Game)'],
      answer: 1,
      explanation: 'Nước 3.Bc4 tạo nên Khai cuộc Ý (Italian Game), hướng thẳng vào ô f7 yếu nhất trên bàn cờ Đen. Nếu Trắng đi 3.Bb5 mới là Ruy Lopez.'
    },
    {
      id: 'q-op-2',
      category: 'openings',
      categoryLabel: 'Khai cuộc',
      difficulty: 'Cơ bản',
      fen: 'rnbqkbnr/pp1ppppp/8/2p5/4P3/8/PPPP1PPP/RNBQKBNR',
      highlight: ['c7', 'c5'],
      boardNote: 'Thế cờ sau 1.e4 c5',
      question: 'Khi Trắng mở cờ 1.e4 và Đen đáp trả ngay bằng 1...c5, đây là khai cuộc nào được các Đại kiện tướng ưa chuộng nhất để phản công?',
      options: ['Phòng thủ Pháp (French Defense)', 'Phòng thủ Caro-Kann', 'Phòng thủ Sicilia (Sicilian Defense)', 'Phòng thủ Scandinavia'],
      answer: 2,
      explanation: '1.e4 c5 chính là Phòng thủ Sicilia (Sicilian Defense). Đen tạo thế trận bất đối xứng ngay lập tức, tranh quyền kiểm soát ô d4 và tránh các thế cờ đối xứng dễ hòa.'
    },
    {
      id: 'q-op-3',
      category: 'openings',
      categoryLabel: 'Khai cuộc',
      difficulty: 'Trung cấp',
      fen: 'r1bqkbnr/pppp1ppp/2n5/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R',
      highlight: ['f1', 'b5'],
      target: ['c6'],
      boardNote: 'Thế cờ sau 1.e4 e5 2.Nf3 Nc6 3.Bb5',
      question: 'Khai cuộc 1.e4 e5 2.Nf3 Nc6 3.Bb5 được đặt theo tên của một linh mục kiêm kỳ thủ thế kỷ XVI người Tây Ban Nha. Ông là ai?',
      options: ['Gioachino Greco', 'Ruy López de Segura', 'François-André Philidor', 'Pedro Damiano'],
      answer: 1,
      explanation: 'Khai cuộc Tây Ban Nha (Ruy Lopez) được đặt theo tên linh mục Ruy López de Segura, người đã phân tích hệ thống này trong cuốn sách cờ vua xuất bản năm 1561.'
    },
    {
      id: 'q-op-4',
      category: 'openings',
      categoryLabel: 'Khai cuộc',
      difficulty: 'Cơ bản',
      fen: 'rnbqkbnr/ppp1pppp/8/3p4/2PP4/8/PP2PPPP/RNBQKBNR',
      highlight: ['c2', 'c4'],
      target: ['d5'],
      boardNote: 'Thế cờ sau 1.d4 d5 2.c4',
      question: 'Mục tiêu chính của nước 2.c4 trong Gambit Hậu (Queen\'s Gambit) là gì?',
      options: [
        'Thí vĩnh viễn 1 Tốt để chiếu hết nhanh trong 5 nước',
        'Tấn công và kéo lệch Tốt trung tâm d5 của Đen để Trắng chiếm trung tâm',
        'Mở đường nhập thành cánh Hậu ở nước thứ 3',
        'Bắt chết quân Tượng c8 của Đen ngay lập tức'
      ],
      answer: 1,
      explanation: 'Gambit Hậu không phải "thí mất" Tốt thật sự. Nước 2.c4 nhằm công phá Tốt trung tâm d5 của Đen; nếu Đen ăn 2...dxc4, Trắng dễ dàng kiểm soát trung tâm mạnh và lấy lại Tốt sau.'
    },
    {
      id: 'q-op-5',
      category: 'openings',
      categoryLabel: 'Khai cuộc',
      difficulty: 'Trung cấp',
      fen: 'rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/8/PPP2PPP/RNBQKBNR',
      highlight: ['e7', 'e6'],
      boardNote: 'Thế cờ sau 1.e4 e6 2.d4 d5',
      question: 'Nhược điểm chiến lược nổi tiếng nhất của bên Đen trong giai đoạn đầu Phòng thủ Pháp (1.e4 e6 2.d4 d5) là gì?',
      options: [
        'Vua Đen không được phép nhập thành nữa',
        'Tượng ô sáng c8 tạm thời bị Tốt e6 chắn đường phát triển',
        'Hậu Đen bị mất ngay ở nước thứ 3',
        'Đen không thể phát triển Mã g8'
      ],
      answer: 1,
      explanation: 'Tốt ở e6 giúp Đen bảo vệ d5 cực kỳ kiên cố nhưng lại che mất đường chéo c8–h3 của Tượng ô sáng — giới cờ thường gọi đây là "Tượng Pháp" (French Bishop) cần kế hoạch giải phóng hợp lý.'
    },

    // --- CHỦ ĐỀ 3: NĂM RA ĐỜI & LỊCH SỬ CỜ VUA (history) ---
    {
      id: 'q-his-1',
      category: 'history',
      categoryLabel: 'Năm ra đời & Lịch sử',
      difficulty: 'Cơ bản',
      fen: null,
      question: 'Tiền thân sớm nhất được giới sử học công nhận của cờ vua hiện đại ra đời vào khoảng thời gian nào và ở quốc gia nào?',
      options: [
        'Thế kỷ VI (khoảng năm 550–600 SCN) tại Ấn Độ với tên gọi Chaturanga',
        'Thế kỷ XII (năm 1150) tại Anh với tên gọi Royal Grid',
        'Thế kỷ I TCN tại Ai Cập cổ đại với tên gọi Senet',
        'Thế kỷ XVIII (năm 1720) tại Pháp trong triều đại Louis XV'
      ],
      answer: 0,
      explanation: 'Cờ vua khởi nguồn từ trò chơi Chaturanga ở Bắc Ấn Độ dưới triều đại Gupta vào khoảng thế kỷ VI (khoảng năm 550–600 SCN). "Chaturanga" nghĩa là "4 binh chủng": bộ binh, kỵ binh, tượng binh và chiến xa.'
    },
    {
      id: 'q-his-2',
      category: 'history',
      categoryLabel: 'Năm ra đời & Lịch sử',
      difficulty: 'Cơ bản',
      fen: null,
      question: 'Thuật ngữ "Checkmate" (Chiếu hết) trong tiếng Anh bắt nguồn từ cụm từ Ba Tư nào của trò chơi Shatranj (thế kỷ VII)?',
      options: [
        '"Shah Mat" — có nghĩa là Nhà vua đã bất lực / không còn lối thoát',
        '"Check Map" — nghĩa là kiểm tra bản đồ trận địa',
        '"King Fall" — tiếng Latinh cổ về sự sụp đổ của pháo đài',
        '"Mate Board" — tên xưởng làm bàn cờ đầu tiên tại Baghdad'
      ],
      answer: 0,
      explanation: 'Khi Chaturanga truyền từ Ấn Độ sang Ba Tư (thế kỷ VII) thành Shatranj, người Ba Tư hô "Shah" (Nhà vua — chiếu) và "Shah Mat" (Nhà vua bị dồn vào đường cùng/bất lực), từ đó biến âm sang châu Âu thành "Checkmate".'
    },
    {
      id: 'q-his-3',
      category: 'history',
      categoryLabel: 'Năm ra đời & Lịch sử',
      difficulty: 'Trung cấp',
      fen: null,
      question: 'Cuộc cách mạng luật chơi biến quân Hậu (Queen) từ quân chỉ đi 1 ô chéo thành quân mạnh nhất bàn cờ diễn ra vào giai đoạn nào?',
      options: [
        'Cuối thế kỷ XV (khoảng 1475–1495) tại miền Nam châu Âu (Tây Ban Nha / Ý)',
        'Năm 1924 khi Liên đoàn Cờ vua Thế giới FIDE ra đời',
        'Thế kỷ VII ngay khi cờ truyền vào đế chế Ba Tư',
        'Thế kỷ XIX tại giải đấu London 1851'
      ],
      answer: 0,
      explanation: 'Trước cuối thế kỷ XV, quân "Cố vấn" (Ferz/Vizier) chỉ đi được đúng 1 ô chéo. Khoảng năm 1475–1495 ở Tây Ban Nha và Ý, luật "Cờ vua của Nữ hoàng nổi giận" (Mad Queen Chess) ra đời, tạo nên diện mạo cờ vua hiện đại.'
    },
    {
      id: 'q-his-4',
      category: 'history',
      categoryLabel: 'Năm ra đời & Lịch sử',
      difficulty: 'Trung cấp',
      fen: null,
      question: 'Giải Vô địch Cờ vua Thế giới chính thức đầu tiên được tổ chức vào năm nào và ai là nhà vô địch đầu tiên?',
      options: [
        'Năm 1851 — Adolf Anderssen',
        'Năm 1886 — Wilhelm Steinitz',
        'Năm 1907 — Emanuel Lasker',
        'Năm 1924 — José Raúl Capablanca'
      ],
      answer: 1,
      explanation: 'Năm 1886, trận đấu chính thức tranh ngôi Vô địch Cờ vua Thế giới đầu tiên diễn ra tại Mỹ giữa Wilhelm Steinitz và Johannes Zukertort. Steinitz thắng 10–5 (hòa 5) và trở thành Nhà vô địch Thế giới đầu tiên.'
    },
    {
      id: 'q-his-5',
      category: 'history',
      categoryLabel: 'Năm ra đời & Lịch sử',
      difficulty: 'Cơ bản',
      fen: null,
      question: 'Liên đoàn Cờ vua Thế giới (FIDE) được thành lập vào ngày tháng năm nào — ngày mà sau này Liên Hợp Quốc chọn làm Ngày Cờ vua Thế giới?',
      options: [
        'Ngày 20/07/1924 tại Paris, Pháp',
        'Ngày 15/05/1896 tại Athens, Hy Lạp',
        'Ngày 11/05/1997 tại New York, Mỹ',
        'Ngày 01/01/1950 tại Moscow, Liên Xô'
      ],
      answer: 0,
      explanation: 'FIDE (Fédération Internationale des Échecs) được thành lập ngày 20/07/1924 tại Paris trong kỳ Thế vận hội Mùa hè. Từ năm 1966 (và được LHQ chính thức công nhận năm 2019), 20/7 hằng năm là Ngày Cờ vua Thế giới.'
    },

    // --- CHỦ ĐỀ 4: SỰ THẬT THÚ VỊ (facts) ---
    {
      id: 'q-fact-1',
      category: 'facts',
      categoryLabel: 'Sự thật thú vị',
      difficulty: 'Cơ bản',
      fen: null,
      question: '"Số Shannon" (10^120) do nhà toán học Claude Shannon ước tính năm 1950 đại diện cho điều gì trong cờ vua?',
      options: [
        'Ước tính cận dưới số ván cờ vua khác nhau có thể xảy ra — lớn hơn số nguyên tử trong vũ trụ quan sát được',
        'Tổng số bàn cờ gỗ được sản xuất trên toàn thế giới từ thế kỷ VI đến nay',
        'Số nước đi tối đa của một ván cờ theo luật FIDE',
        'Hệ số điểm Elo tối đa mà một kỳ thủ con người có thể đạt được'
      ],
      answer: 0,
      explanation: 'Năm 1950, Claude Shannon tính toán số ván cờ khả dĩ vào khoảng 10^120, trong khi số nguyên tử trong vũ trụ quan sát được chỉ ước khoảng 10^80. Điều này lý giải vì sao cờ vua gần như vô tận.'
    },
    {
      id: 'q-fact-2',
      category: 'facts',
      categoryLabel: 'Sự thật thú vị',
      difficulty: 'Trung cấp',
      fen: null,
      question: 'Ván đấu cờ vua chính thức dài nhất lịch sử (Ivan Nikolić vs. Goran Arsović, Belgrade 1989) đã kéo dài bao nhiêu nước đi?',
      options: [
        '112 nước đi và Trắng thắng',
        '269 nước đi (kéo dài hơn 20 giờ) và kết thúc với tỷ số hòa',
        '512 nước đi và Đen thắng bằng chiếu hết Tượng + Mã',
        '89 nước đi vì thời đó chưa có luật 50 nước'
      ],
      answer: 1,
      explanation: 'Trận Ivan Nikolić gặp Goran Arsović tại Belgrade năm 1989 kéo dài đúng 269 nước trong 20 giờ 15 phút trước khi hòa. Thời điểm đó FIDE tạm nâng giới hạn lên 100 nước cho tàn cuộc Xe + Tượng đấu Xe.'
    },
    {
      id: 'q-fact-3',
      category: 'facts',
      categoryLabel: 'Sự thật thú vị',
      difficulty: 'Cơ bản',
      fen: null,
      question: 'Theo truyền thuyết lịch sử châu Âu thế kỷ XII, chiếc bàn cờ vua có bản lề gập đôi ra đời từ ý tưởng của ai?',
      options: [
        'Một linh mục muốn giấu bàn cờ như hai cuốn sách xếp cạnh nhau trên kệ',
        'Vua Napoleon để mang theo khi hành quân qua dãy Alps',
        'Hãng đồng hồ Thụy Sĩ để đựng vừa đồng hồ bấm giờ bên trong',
        'Wilhelm Steinitz khi đi tàu thủy sang Mỹ thi đấu năm 1886'
      ],
      answer: 0,
      explanation: 'Vào khoảng năm 1125, khi giáo hội từng cấm các tu sĩ chơi cờ, một linh mục đã sáng chế ra chiếc bàn cờ gập đôi nhìn từ bên ngoài y hệt hai quyển sách đóng bìa da đặt trên giá sách.'
    },
    {
      id: 'q-fact-4',
      category: 'facts',
      categoryLabel: 'Sự thật thú vị',
      difficulty: 'Trung cấp',
      fen: null,
      question: 'Tháng 5/1997 đánh dấu cột mốc chấn động nào giữa trí tuệ nhân tạo và cờ vua?',
      options: [
        'AlphaZero tự học cờ vua trong 4 giờ và thắng Stockfish',
        'Siêu máy tính Deep Blue (IBM) đánh bại Đương kim Vô địch Thế giới Garry Kasparov trong trận đấu 6 ván',
        'Lần đầu tiên hai máy tính chơi cờ qua vệ tinh không gian',
        'FIDE chính thức cho phép máy tính đăng ký thi đấu giải vô địch thế giới'
      ],
      answer: 1,
      explanation: 'Ngày 11/05/1997, Deep Blue của IBM thắng Garry Kasparov với tỷ số 3.5–2.5 — lần đầu tiên trong lịch sử một chương trình máy tính đánh bại đương kim vô địch thế giới trong trận đấu tiêu chuẩn.'
    }
  ],

  // 3. DÒNG THỜI GIAN LỊCH SỬ CỜ VUA
  timeline: [
    {
      year: '~550–600 SCN',
      era: 'Khởi nguyên tại Ấn Độ',
      title: 'Sự ra đời của Chaturanga (Triều đại Gupta)',
      desc: 'Trò chơi chiến thuật mô phỏng 4 binh chủng quân đội cổ đại Ấn Độ: Bộ binh (Tốt), Kỵ binh (Mã), Tượng binh (Tượng) và Chiến xa (Xe) cùng Nhà vua và Cố vấn trên bàn 8×8.'
    },
    {
      year: 'Thế kỷ VII',
      era: 'Ba Tư & Thế giới Ả Rập',
      title: 'Shatranj và câu nói "Shah Mat"',
      desc: 'Từ Ấn Độ, trò chơi truyền sang Ba Tư dưới tên Shatranj. Giới học giả Ả Rập viết những cuốn sách khai cuộc và thế cờ (Mansubat) đầu tiên của nhân loại.'
    },
    {
      year: '~1475–1495',
      era: 'Châu Âu thời Phục Hưng',
      title: 'Cách mạng quân Hậu & Cờ vua Hiện đại',
      desc: 'Tại Tây Ban Nha và Ý, quân Hậu và Tượng được trao tầm di chuyển dài xuyên bàn cờ; luật Tốt đi 2 ô ở nước đầu và "bắt tốt qua đường" (En Passant) ra đời, giúp nhịp độ ván cờ nhanh và sắc bén hơn hẳn.'
    },
    {
      year: '1851',
      era: 'Kỷ nguyên giải đấu',
      title: 'Giải Cờ vua Quốc tế đầu tiên tại London',
      desc: 'Tổ chức song song Triển lãm Thế giới 1851 tại London. Bộ quân cờ chuẩn hóa kiểu Staunton (ra mắt năm 1849) được sử dụng rộng rãi từ cột mốc này.'
    },
    {
      year: '1886',
      era: 'Ngôi vương chính thức',
      title: 'Wilhelm Steinitz — Vua cờ Thế giới đầu tiên',
      desc: 'Trận tranh ngôi chính thức đầu tiên giữa Steinitz và Zukertort khép lại với chiến thắng của Steinitz. Ông cũng là cha đẻ của trường phái cờ vua vị trí hiện đại.'
    },
    {
      year: '20/07/1924',
      era: 'Chuẩn hóa toàn cầu',
      title: 'Thành lập Liên đoàn Cờ vua Thế giới (FIDE)',
      desc: 'Ra đời tại Paris với khẩu hiệu Latinh "Gens una sumus" ("Chúng ta là một gia đình"). Ngày 20/7 hằng năm trở thành Ngày Cờ vua Thế giới.'
    },
    {
      year: '05/1997',
      era: 'Con người & Máy tính',
      title: 'Deep Blue đánh bại Garry Kasparov (3.5–2.5)',
      desc: 'Siêu máy tính của IBM tính được 200 triệu thế cờ mỗi giây đã thắng nhà vô địch thế giới đương nhiệm, mở ra kỷ nguyên phần mềm phân tích hỗ trợ huấn luyện cờ vua.'
    },
    {
      year: '2014 – 2024',
      era: 'Kỷ nguyên hiện đại',
      title: 'Đỉnh Elo 2882 của Magnus Carlsen & Nhà vô địch trẻ nhất Gukesh',
      desc: 'Magnus Carlsen lập kỷ lục Elo 2882 (tháng 5/2014). Tháng 12/2024 tại Singapore, kỳ thủ 18 tuổi Gukesh Dommaraju đánh bại Ding Liren để trở thành Nhà vô địch Thế giới trẻ nhất lịch sử.'
    }
  ],

  // 4. SỰ THẬT THÚ VỊ (CHESS FACTS)
  facts: [
    {
      id: 'fact-shannon',
      stat: '10¹²⁰',
      label: 'Số Shannon',
      title: 'Nhiều ván cờ hơn số nguyên tử trong vũ trụ',
      detail: 'Chỉ sau 4 nước đi đầu tiên của mỗi bên đã có hơn 318 tỷ thế cờ có thể phát sinh. Tổng số ván cờ ước tính (~10¹²⁰) bỏ xa số nguyên tử trong vũ trụ quan sát được (~10⁸⁰).'
    },
    {
      id: 'fact-fools-mate',
      stat: '2 nước',
      label: 'Ván cờ ngắn nhất',
      title: 'Fool\'s Mate — Chiếu hết trong chớp mắt',
      detail: 'Chỉ cần Trắng đi 1.f3 e5 2.g4??, Đen lập tức chiếu hết bằng 2...Qh4#. Nếu Trắng muốn chiếu hết Đen nhanh nhất thì cần tối thiểu 3 nước (khi Đen mắc lỗi tương tự).'
    },
    {
      id: 'fact-longest-game',
      stat: '269 nước',
      label: 'Ván đấu kỷ lục 1989',
      title: 'Hơn 20 giờ thi đấu để nhận kết quả hòa',
      detail: 'Ván đấu giữa Ivan Nikolić và Goran Arsović tại Belgrade (1989) kéo dài 269 nước (20 giờ 15 phút) trong tàn cuộc Xe + Tượng đấu Xe và kết thúc hòa bất phân thắng bại.'
    },
    {
      id: 'fact-folding-board',
      stat: 'Thế kỷ XII',
      label: 'Bàn cờ gập đôi',
      title: 'Phát minh để "ngụy trang" thành sách',
      detail: 'Khoảng năm 1125, khi cờ vua bị hạn chế trong tu viện, một linh mục sáng tạo ra bàn cờ gập bản lề trông như hai cuốn sách cổ khi khép lại.'
    },
    {
      id: 'fact-blindfold',
      stat: '48 bàn',
      label: 'Kỷ lục cờ mù Guinness',
      title: 'Chơi 48 ván không nhìn bàn cờ cùng lúc',
      detail: 'Tháng 12/2016 tại Las Vegas, Đại kiện tướng Timur Gareyev đã chơi đồng loạt 48 bàn cờ mù trong hơn 19 giờ (đạt 35 thắng, 7 hòa, 6 thua) trong khi đạp xe đạp tĩnh!'
    },
    {
      id: 'fact-clock',
      stat: '1883',
      label: 'Đồng hồ cơ 2 mặt',
      title: 'Trước đó người ta dùng đồng hồ cát',
      detail: 'Trước giải London 1883, nhiều ván cờ kéo dài tới 14 tiếng vì kỳ thủ suy nghĩ quá lâu. Chiếc đồng hồ cơ học 2 mặt (toggling clock) của Thomas Bright Wilson đã khai sinh cờ nhanh và cờ chớp.'
    },
    {
      id: 'fact-en-passant',
      stat: 'Thế kỷ XV',
      label: 'Luật Bắt tốt qua đường',
      title: 'Luật ra đời chỉ để chống "lách luật"',
      detail: 'Khi luật cho phép Tốt đi 2 ô ở nước đầu được áp dụng để tăng tốc khai cuộc, luật En Passant lập tức được bổ sung để Tốt đối phương không bị "nhảy qua mặt" một cách bất công.'
    },
    {
      id: 'fact-vn-hero',
      stat: '2741',
      label: 'Dấu ấn Việt Nam',
      title: 'Lê Quang Liêm — Nhà vô địch Cờ chớp Thế giới 2013',
      detail: 'Đại kiện tướng Lê Quang Liêm từng vô địch Cờ chớp Thế giới năm 2013 tại Nga, hai lần vô địch Aeroflot Open và vươn lên nhóm top 15 thế giới với Elo đỉnh cao 2741.'
    }
  ],

  // 5. DỮ LIỆU DỰ PHÒNG CHO MODULE FETCH API (CHESS.COM PUBLIC API 0-KEY — JSA BUỔI 6)
  grandmastersFallback: [
    {
      username: 'magnuscarlsen',
      name: 'Magnus Carlsen',
      title: 'GM',
      country: 'Na Uy',
      rapid: 2925,
      blitz: 3290,
      note: '5 lần Vô địch Cờ tiêu chuẩn Thế giới, giữ kỷ lục Elo FIDE cao nhất lịch sử (2882).'
    },
    {
      username: 'hikaru',
      name: 'Hikaru Nakamura',
      title: 'GM',
      country: 'Hoa Kỳ',
      rapid: 2810,
      blitz: 3320,
      note: '5 lần Vô địch Quốc gia Mỹ, biểu tượng cờ chớp tốc độ hàng đầu thế giới.'
    },
    {
      username: 'fabianocaruana',
      name: 'Fabiano Caruana',
      title: 'GM',
      country: 'Hoa Kỳ',
      rapid: 2795,
      blitz: 3110,
      note: 'Kỳ thủ có Elo FIDE cao thứ ba mọi thời đại (2844), bậc thầy chuẩn bị khai cuộc.'
    },
    {
      username: 'liemle',
      name: 'Lê Quang Liêm',
      title: 'GM',
      country: 'Việt Nam',
      rapid: 2735,
      blitz: 3045,
      note: 'Nhà vô địch Cờ chớp Thế giới 2013, niềm tự hào số 1 của cờ vua Việt Nam.'
    }
  ]
};
