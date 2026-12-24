window.GAME_DATA = {
  evidence: {
    bodyReport: {
      icon: "⚕️", name: "Khám nghiệm ban đầu", category: "Pháp y",
      desc: "Bác sĩ pháp y ghi nhận nạn nhân tử vong trong khoảng <strong>21:05–21:35</strong>. Miệng có mùi khét nhẹ, niêm mạc kích ứng, tay chân co giật tư thế ngộ độc cấp. Xét nghiệm nhanh cho thấy <strong>arsenic (thạch tín)</strong> trong máu. Nạn nhân tử vong khoảng 30–60 phút sau khi uống liều lớn — tức chất độc được đưa vào cơ thể loanh quanh <strong>20:30–20:45</strong>.",
      significance: "Khung giờ tử vong này loại trực tiếp những người có bằng chứng ngoại phạm chắc chắn trong khoảng 20:00–21:40, và buộc chất độc phải được bỏ vào thứ nạn nhân uống vào khoảng 20:35."
    },
    labTea: {
      icon: "🧪", name: "Kết quả xét nghiệm trà", category: "Xét nghiệm",
      desc: "Ba mẫu được xét nghiệm riêng: <strong>tách của ông Phúc có thạch tín hàm lượng cao</strong>; ấm trà sâm thì sạch; chén của bà Mai (uống cùng một ấm lúc 20:15) cũng sạch. Bánh đậu xanh Linh mang đến xét nghiệm cũng không có độc.",
      significance: "Đây là điểm nghịch lý then chốt: nếu độc bỏ vào ấm khi pha, cả hai người uống cùng ấm đều trúng độc. Độc chỉ có trong <em>tách riêng</em> của nạn nhân — nghĩa là nó được bỏ vào <strong>sau khi trà đã rót xong</strong>."
    },
    fingerprint: {
      icon: "🖐️", name: "Dấu vân tay trên tách", category: "Xét nghiệm",
      desc: "Trên thành ngoài tách của ông Phúc có dấu vân tay rõ nét của <strong>Trần Quốc Bảo</strong>, chồng lên dấu mờ của bà Mai (người bưng tách vào phòng). Phòng xét nghiệm lưu hồ sơ vân tay nhân viên nhà thuốc nên đối chiếu được ngay.",
      significance: "Bà Mai khai tách được úp trên kệ, bà lấy và bưng vào lúc 20:14, còn Bảo nói đã về từ 19:30 và không chạm vào tách tối qua. Vậy dấu tay Bảo xuất hiện trên tách… <strong>sau khi bà Mai rời phòng</strong>."
    },
    cupShelf: {
      icon: "🍵", name: "Kệ tách & chén của bà Mai", category: "Hiện trường",
      desc: "Góc kệ cạnh bếp còn nguyên thói quen của gia đình: tách dùng riêng của ông Phúc được úp trên kệ, chén của bà Mai đã được rửa và úp cạnh đó. Bà Mai xác nhận bà tự rót chén mình lúc 20:15, uống ở bếp rồi rửa úp — chén còn ướt nhẹ và sạch trà sâm ở đáy.",
      significance: "Khẳng định trình tự: bà Mai rót trà, bưng tách của chồng vào phòng, tự uống chén của mình ở bếp. Bà không có lý do chạm lại vào tách của chồng sau đó."
    },
    ledger: {
      icon: "🧾", name: "Sổ quỹ & hai hóa đơn", category: "Hiện trường",
      desc: "Sổ quỹ của ông Phúc bị khoanh đỏ hai khoản: <strong>96 triệu ngày 12/9</strong> và <strong>86 triệu ngày 28/10</strong>, cùng là hóa đơn của công ty phân phối Thiên Minh. Dưới hai khoản này ghi tay: <em>“Kho không có hàng. Hỏi lại Tuấn.”</em> Tiền mặt trong két chỉ còn 48 triệu trong khi sổ sách phải còn khoảng 230 triệu — thâm hụt đúng <strong>182 triệu</strong>.",
      significance: "182 triệu biến mất qua đúng hai hóa đơn được cho là của công ty Tuấn. Nếu Tuấn xác nhận chưa từng giao hàng, kẻ làm giả hóa đơn chính là người đã giấu khoản thâm hụt — và sắp bị lộ."
    },
    memo: {
      icon: "📝", name: "Giấy ghi kiểm kê 15/11", category: "Hiện trường",
      desc: "Kẹp trong sổ tay của nạn nhân là mẩu giấy viết tối 13/11: <em>“9h sáng mai 15/11 kiểm kê với Bảo. Hai hóa đơn 12/9, 28/10 không khớp kho. Cho nó giải thích trước mặt Mai.”</em> Bên dưới còn gạch chân hai lần chữ <strong>“Mai”</strong>.",
      significance: "Nạn nhân đã lên lịch đối chất sáng hôm sau. Người biết tin này có một đêm duy nhất để ngăn sự thật lộ ra — động cơ thời gian cực kỳ rõ ràng."
    },
    cabinetLog: {
      icon: "🗄️", name: "Tủ độc & nhật ký xuất thuốc", category: "Hiện trường",
      desc: "Tủ thuốc độc khóa kín bằng ổ khóa riêng. Một ô ghi <strong>“Thạch tín — 50g”</strong> trống trơn. Nhật ký xuất thuốc ngày 13/11 có một dòng bị tẩy xóa mạnh, chỉ còn lờ mờ chữ <em>“thạch… kho”</em>. Bà Mai và Linh xác nhận chỉ có <strong>ông Phúc và Bảo</strong> giữ chìa tủ độc; Bảo giữ chìa dự phòng từ năm 2023 để lấy thuốc khi ông vắng mặt.",
      significance: "Người εκτός gia đình có đường tiếp cận thạch tín hợp lệ bị thu hẹp xuống đúng hai người. Ông Phúc là nạn nhân — kẻ còn lại giữ chìa là người duy nhất có thể lấy độc mà không phá khóa."
    },
    phoneLog: {
      icon: "📞", name: "Nhật ký điện thoại", category: "Hiện trường",
      desc: "Điện thoại bàn của nạn nhân ghi: <strong>20:42 Linh gọi tới</strong> (nói chuyện 5 phút, giọng ông Phúc khàn và ho nhiều); <strong>20:48 gọi cho Bảo</strong> nhưng không ai bắt máy; <strong>21:15 Bảo nhắn tin</strong> cho ông Phúc: <em>“Bố ngủ sớm nhé, mai con qua kiểm kê cùng bố.”</em> Không có cuộc gọi nào khác trong đêm.",
      significance: "Cuộc gọi 20:42 chứng minh nạn nhân còn sống và đã có triệu chứng sau 20:42. Đồng thời nó tạo ra mốc cứng: chất độc phải vào người <strong>trước</strong> cuộc gọi này, trong khi Bảo vẫn khẳng định mình ở nhà từ 19:30."
    },
    camera: {
      icon: "📹", name: "Trích xuất camera hẻm sau", category: "Hiện trường",
      desc: "Camera hẻm sau ghi lại: <strong>20:24</strong> một người đội mũ lưỡi trai, đeo đồng hồ bạc mặt xanh, giày thể thao trắng viền đỏ bước vào từ cửa hẻm phía cửa sổ phòng bào chế; <strong>20:31</strong> người đó quay ra, tay cầm vật nhỏ vo tròn, bước nhanh về đầu hẻm. Mặt bị mũ che, nhưng vóc dáng, đồng hồ và giày đều rất đặc trưng.",
      significance: "Khung 20:24–20:31 nằm gọn giữa lúc bà Mai rời phòng (20:14) và cuộc gọi yếu ớt của nạn nhân (20:42). Đây là khoảng thời gian duy nhất kẻ thủ ác có thể có mặt."
    },
    glove: {
      icon: "🧤", name: "Găng tay & lọ rỗng ở thùng rác", category: "Hiện trường",
      desc: "Đáy thùng rác hẻm sau có một chiếc găng tay cao su dính bột trắng, một lọ thủy tinh nhỏ nhãn <strong>“Thạch tín”</strong> đã rỗng và giấy lau tay. Xét nghiệm xác nhận bột trắng là arsenic — trong lọ còn sót lượng tương đương 50g đã lấy từ tủ độc.",
      significance: "Kẻ gây án đã bỏ lại bằng chứng ngay lối thoát của mình trong cùng khung giờ camera ghi hình. Găng tay — vật chỉ người làm việc trong phòng bào chế mới dùng — cho thấy hung thủ chen giữa vai “người nhà” và “kẻ ngoài”."
    },
    windowMark: {
      icon: "🪟", name: "Then cửa sổ lỏng & dấu giày", category: "Hiện trường",
      desc: "Then cài cửa sổ phòng bào chế bị lỏng bản lề: nếu chỉ khép nhẹ mà không dập mạnh, chốt không ăn vào ổ. Trên bậu cửa còn vệt xước mới và một ít bùn đất dính đế giày thể thao. Kỹ thuật viên kết luận cửa sổ có thể bị đẩy mở từ bên ngoài bằng tay không, ở góc trái, nếu biết đúng điểm yếu của then.",
      significance: "Người ngoài không quen nhà khó biết điểm yếu của then cửa sổ. Bà Mai khai <strong>Bảo từng sửa then này hồi tháng 9</strong> — hung thủ biết chính xác cách vào mà không phá cửa phòng đã khóa trong."
    },
    cafeBill: {
      icon: "☕", name: "Hóa đơn & ảnh quán Café Lành", category: "Thẩm vấn",
      desc: "Tuấn đưa ra hóa đơn quán Café Lành: gọi món lúc 19:02, thanh toán 21:42, bàn gần cửa sổ có camera quán. Một bức ảnh đăng lúc 20:16 trên trang cá nhân của Tuấn có định vị tại quán, trong ảnh anh đang gọi điện với hai đối tác. Nhân viên quán xác nhận anh không rời đi.",
      significance: "Tuấn có ngoại phạm vật chứng độc lập trong toàn bộ khung giờ gây án. Động cơ đòi nợ là có thật, nhưng ông Phúc chết thì khoản nợ 200 triệu càng khó đòi — giết chủ nợ là hành vi vô lý về lợi ích."
    },
    shiftLog: {
      icon: "🏥", name: "Bảng trực & log điểm danh của Linh", category: "Thẩm vấn",
      desc: "Bệnh viện tỉnh xác nhận Linh nhận ca trực đêm lúc <strong>20:02</strong> (chấm vân tay), làm việc liên tục ở khoa hồi sức đến 06:00 hôm sau. Đồng nghiệp trực cùng ca và camera hành lang bệnh viện đều ghi nhận cô ở bệnh viện trong đêm 14/11. Kho thuốc của bệnh viện kiểm kê đủ, không thiếu thạch tín.",
      significance: "Linh rời nhà lúc 19:05 — trước cả khi bà Mai pha trà. Cô không thể bỏ độc vào tách lúc 20:24, và cuộc gọi 20:42 của cha cô diễn ra khi cô đang ở bệnh viện."
    }
  },

  scenes: [
    {
      id: "body", x: 48, y: 80, label: "Bàn làm việc & vị trí nạn nhân",
      title: "Bàn làm việc — nơi ông Phúc gục xuống",
      body: [
        "Ghế bị đổ nghiêng, một tay ông Phúc vẫn đặt trên sổ quỹ như vừa viết dở rồi khuỵu xuống. Không có dấu hiệu giằng co, không có vết thương ngoài da. Trên bàn cạnh tay nạn nhân là tách trà uống dở một nửa.",
        "Đáng chú ý: ông Phúc có thói quen khóa trái cửa phòng mỗi khi kiểm kê sổ sách buổi tối — bà Mai phải dùng chìa dự phòng trong ngăn kéo để phá vào lúc 22:05. Cửa sổ thì chỉ khép hờ, then cài lỏng như chưa từng được dập chặt."
      ],
      finding: "Pháp y xác định tử vong <b>21:05–21:35</b> do ngộ độc <b>thạch tín (arsenic)</b> cấp — uống liều lớn khoảng 30–60 phút trước, tức vào khoảng <b>20:30–20:45</b>.",
      evidence: ["bodyReport"]
    },
    {
      id: "tea", x: 65, y: 60, label: "Tách trà & ấm sâm",
      title: "Ấm trà sâm và tách của nạn nhân",
      body: [
        "Ấm đất còn nóng âm ỉ, mùi sâm thơm nhưng lẫn một mùi khét nhẹ rất khó nhận ra nếu không ngửi kỹ. Tách của ông Phúc còn một nửa nước trà, đáy tách có cặn bột mịn màu trắng xám không tan — thứ không thể là bã sâm.",
        "Chính cặn bột này là điểm bất thường nhất của hiện trường: trà sâm pha từ lá nguyên không bao giờ để lại cặn trắng mịn như vậy khi rót ra tách."
      ],
      finding: "Xét nghiệm khẳng định <b>chỉ tách của ông Phúc có thạch tín</b>; ấm trà và chén của bà Mai sạch độc. Trên tách còn có <b>dấu vân tay của Trần Quốc Bảo</b>.",
      evidence: ["labTea", "fingerprint"]
    },
    {
      id: "ledger", x: 32, y: 63, label: "Sổ quỹ & hóa đơn trên bàn",
      title: "Sổ quỹ mở dở và hai hóa đơn bị khoanh đỏ",
      body: [
        "Cuốn sổ quỹ nhà thuốc mở đúng trang có hai khoản bị khoanh đỏ bằng bút mực: 96 triệu ngày 12/9 và 86 triệu ngày 28/10, đều ghi là tiền hàng của công ty phân phối Thiên Minh.",
        "Kẹp trong sổ là kẹp giấy mỏng ghi lịch kiểm kê sáng mai. Nét chữ của ông Phúc nặng và gạch chân hai lần — không phải ghi chú vu vơ, mà là quyết định đã chốt."
      ],
      finding: "Két tiền thiếu đúng <b>182 triệu</b> — trùng khớp hai hóa đơn không có hàng trong kho. Ông Phúc đã hẹn <b>9h sáng 15/11</b> kiểm kê và hỏi Bảo trước mặt vợ mình.",
      evidence: ["ledger", "memo"]
    },
    {
      id: "phone", x: 44, y: 59, label: "Điện thoại bàn",
      title: "Điện thoại bàn — những cuộc gọi cuối cùng",
      body: [
        "Màn hình điện thoại bàn vẫn sáng nhật ký cuộc gọi. Cuộc gọi gần nhất không phải từ hung thủ, mà là từ con gái nạn nhân lúc 20:42 — kéo dài đúng 5 phút.",
        "Hai mươi phút sau, máy nhận một tin nhắn chúc ngủ ngon kèm lời hẹn sáng mai, trong khi chủ nhân của nó lẽ ra phải đang nằm gục vì ngộ độc."
      ],
      finding: "<b>20:42</b> ông Phúc còn nói chuyện được với Linh dù giọng đã khàn. <b>20:48</b> ông gọi Bảo không ai nghe. <b>21:15</b> Bảo nhắn tin như thể mọi chuyện bình thường.",
      evidence: ["phoneLog"]
    },
    {
      id: "cabinet", x: 44, y: 28, label: "Tủ thuốc độc",
      title: "Tủ độc — chiếc lọ biến mất",
      body: [
        "Tủ gỗ khóa riêng nằm sát vách, bên trong xếp hàng lọ thuốc độc có nhãn đỏ. Một ô ghi “Thạch tín — 50g” trống không, còn nguyên vòng bụi của chiếc lọ vừa bị lấy đi không lâu.",
        "Cuốn nhật ký xuất thuốc đặt trong tủ có một dòng bị tẩy xóa bằng dung dịch đến nhòe cả giấy. Qua ánh đèn cực tím, kỹ thuật viên đọc được tàn tích của cụm từ “thạch… kho”."
      ],
      finding: "Một lọ thạch tín 50g vừa biến mất. Chỉ <b>ông Phúc và Bảo</b> có chìa tủ độc; dòng nhật ký bị tẩy cho thấy việc lấy thuốc đã bị giấu.",
      evidence: ["cabinetLog"]
    },
    {
      id: "shelf", x: 13, y: 66, label: "Kệ tách cạnh bếp",
      title: "Kệ tách — thói quen không nói dối",
      body: [
        "Kệ gỗ cạnh bếp vẫn giữ nguyên thói quen chục năm của gia đình này: tách dùng riêng của ông Phúc úp trên kệ, chén của bà Mai rửa sạch úp ngay bên cạnh — vẫn còn hơi ẩm.",
        "Cấu trúc hiện trường cho thấy bà Mai không hề mang tách của chồng ra lại sau khi rót: bà chỉ bưng tách vào phòng một lần lúc 20:14 rồi ra bếp uống chén của mình."
      ],
      finding: "Chén của bà Mai sạch độc và đã rửa úp ngay trong đêm. Trình tự pha — rót — bưng vào phòng được khóa chặt trong khoảng <b>20:10–20:15</b>.",
      evidence: ["cupShelf"]
    },
    {
      id: "window", x: 80, y: 25, label: "Cửa sổ phòng bào chế",
      title: "Cửa sổ — lối vào không cần phá khóa",
      body: [
        "Cửa sổ phòng bào chế nhìn ra hẻm sau, khung gỗ đã cũ. Then cài bị lỏng bản lề từ lâu: khép cửa mà không dập mạnh thì chốt chỉ chạm hờ, gió mạnh hay một lực đẩy đúng góc là mở toang.",
        "Trên bậu cửa có vệt xước mới và bùn đất của đế giày thể thao. Không có dấu cạy phá bằng công cụ — người mở cửa dùng tay, và biết rõ phải đẩy ở góc nào."
      ],
      finding: "Cửa sổ có thể mở từ ngoài mà không để lại dấu phá. Bà Mai xác nhận <b>Bảo là người từng sửa then cửa sổ này hồi tháng 9</b>.",
      evidence: ["windowMark"]
    },
    {
      id: "cameraBox", x: 61, y: 20, label: "Đầu ghi camera",
      title: "Đầu ghi camera — 7 phút bị lãng quên",
      body: [
        "Đầu ghi hình của tiệm nằm trên kệ cao, còn kết nối thẻ nhớ của camera hẻm sau. Camera trước cửa tiệm đã ghi Tuấn rời đi 18:35 và Linh rời đi 19:05 — nhưng camera hẻm sau, nơi ít ai để ý, lại ghi được đoạn phim đáng giá nhất vụ án.",
        "Đoạn phim tối mờ, mặt người đội mũ bị che, nhưng đồng hồ bạc mặt xanh lấp loáng và đôi giày thể thao trắng viền đỏ hiện rõ từng nhịp bước."
      ],
      finding: "Camera ghi một người trang phục như trên <b>vào hẻm lúc 20:24</b>, rời đi lúc <b>20:31</b> với vật nhỏ vo tròn trên tay — đúng khoảng giữa lúc bà Mai rời phòng và cuộc gọi 20:42.",
      evidence: ["camera"]
    },
    {
      id: "trash", x: 10, y: 86, label: "Thùng rác hẻm sau",
      title: "Thùng rác hẻm sau — nơi hung thủ “giấu” bằng chứng",
      body: [
        "Thùng rác kim loại ở đầu hẻm chứa rác sinh hoạt bình thường, nhưng dưới đáy, bị vùi dưới lá trà ướt, là một chiếc găng tay cao su vo tròn dính bột trắng.",
        "Ngay cạnh đó là lọ thủy tinh nhỏ rỗng tuếch, nhãn đỏ ghi “Thạch tín — Phúc Thọ”. Hung thủ trong lúc vội vàng đã vứt cả tang vật xuống đây thay vì mang đi xa."
      ],
      finding: "Bột trên găng tay và cặn trong lọ đều là <b>arsenic</b>. Lọ rỗng tương đương đúng lọ 50g vừa mất trong tủ độc.",
      evidence: ["glove"]
    },
    {
      id: "safe", x: 86, y: 68, label: "Két sắt của tiệm",
      title: "Két sắt — con số không biết nói dối",
      body: [
        "Két sắt cũ của gia đình bị mở bằng mã số quen thuộc, bên trong chỉ còn vài cọc tiền lẻ và một tập hồ sơ xuất hàng. Ông Phúc giữ sổ sách cẩn thận đến mức két lúc nào cũng khớp sổ — cho đến đêm nay.",
        "Đếm lại toàn bộ tiền mặt và đối chiếu ghi chép, con số thiếu hụt hiện ra: 182 triệu, tròn đến từng đồng với tổng hai hóa đơn bị khoanh đỏ trong sổ quỹ."
      ],
      finding: "Két thiếu <b>đúng 182 triệu</b>. Đây không phải thất thoát lẻ tẻ — mà là hai lần rút tiền lớn có hóa đơn chứng từ kèm theo.",
      evidence: ["ledger"]
    }
  ],

  timeline: [
    { time: "17:40", text: "Linh đến nhà mang bánh đậu xanh, tranh cãi với cha về việc bán nhà thuốc.", requiresEvidence: "phoneLog" },
    { time: "18:10", text: "Tuấn đến đòi nợ 200 triệu, cãi lớn với ông Phúc trước mặt gia đình.", requiresEvidence: "cafeBill" },
    { time: "18:35", text: "Tuấn rời tiệm, đến Café Lành ngồi đến 21:42 (hóa đơn + camera quán).", requiresEvidence: "cafeBill" },
    { time: "19:05", text: "Linh rời nhà đi trực đêm; 20:02 điểm danh ở bệnh viện.", requiresEvidence: "shiftLog" },
    { time: "19:30", text: "Bảo rời tiệm — theo lời khai của chính anh ta.", flag: "baoShiftDone" },
    { time: "20:10", text: "Bà Mai pha trà sâm, rót tách cho chồng, tự uống chén của mình lúc 20:15.", requiresEvidence: "cupShelf" },
    { time: "20:14", text: "Bà Mai bưng tách vào phòng bào chế rồi lên phòng khách xem TV.", requiresEvidence: "cupShelf" },
    { time: "20:24", text: "Camera hẻm sau ghi một người đội mũ, đeo đồng hồ bạc đi vào phía cửa sổ.", requiresEvidence: "camera" },
    { time: "20:42", text: "Ông Phúc gọi cho Linh: giọng khàn, ho nhiều — đã trúng độc nhưng còn nói được.", requiresEvidence: "phoneLog" },
    { time: "21:05–35", text: "Ông Phúc tử vong tại bàn làm việc do ngộ độc thạch tín cấp.", requiresEvidence: "bodyReport" },
    { time: "22:05", text: "Bà Mai phá cửa phòng khóa trong, phát hiện thi thể và báo cảnh sát.", flag: "maiDiscoverDone" }
  ],

  suspects: [
    {
      id: "mai", name: "Nguyễn Thu Mai", role: "Vợ nạn nhân · 62 tuổi", color: "#7a4a6b", initials: "TM",
      summary: "Pha trà cho chồng mỗi tối suốt 40 năm. Trong mắt hàng xóm là người phụ nữ hiền hậu, cẩn thận đến mức giữ cả chìa khóa dự phòng của phòng bào chế.",
      topics: [
        {
          id: "mai_tea", label: "Bà pha trà tối qua thế nào?",
          responses: [
            { w: "you", t: "Thưa bà, xin bà kể lại đúng trình tự pha trà tối qua." },
            { w: "suspect", t: "Như mọi tối thôi điều tra viên ạ. Khoảng 20 giờ 10 tôi đun ấm sâm đất, hãm chừng năm phút rồi rót. Tách của ông ấy tôi để lên khay, bưng vào phòng bào chế đặt ngay cạnh tay ông ấy." },
            { w: "suspect", t: "Tôi tự rót chén của mình ở bếp, uống lúc hai mươi mười lăm, rửa rồi úp lên kệ. Xong tôi lên phòng khách xem thời sự. Ông ấy quen khóa cửa mỗi khi xem sổ — tôi không vào quấy rầy." },
            { w: "narrator", t: "Trình tự này khớp với chén sạch còn ướt trên kệ và kết quả xét nghiệm: chén của bà sạch độc, tách của nạn nhân thì không." }
          ], flag: "maiTeaDone"
        },
        {
          id: "mai_discover", label: "Bà phát hiện thi thể ra sao?",
          responses: [
            { w: "you", t: "Lúc nào bà thấy ông Phúc bất thường?" },
            { w: "suspect", t: "Hơn mười giờ tôi xuống rót nước thì thấy cửa phòng vẫn khóa trong. Tôi gọi mấy tiếng không ai đáp, đành lấy chìa dự phòng trong ngăn kéo mở vào. Ông ấy gục bên bàn, tách trà uống dở một nửa. Tôi hoảng quá… gọi cấp cứu rồi gọi các anh." },
            { w: "suspect", t: "Cửa sổ tôi không để ý lắm, cứ tưởng gió làm khép lại. Ai ngờ…" }
          ], flag: "maiDiscoverDone"
        },
        {
          id: "mai_keys", label: "Ai giữ chìa tủ thuốc độc?", requiresEvidence: "cabinetLog", lockedHint: "Hãy khám tủ thuốc độc ở hiện trường trước khi hỏi về chìa khóa.",
          responses: [
            { w: "you", t: "Chiếc lọ thạch tín trong tủ không cánh mà bay. Ai có chìa mở tủ này?" },
            { w: "suspect", t: "Chỉ có tôi một chìa chính ông ấy giữ, còn một chìa dự phòng giao cho thằng Bảo từ hồi 2023. Hồi đó ông Phúc đi công tác, cần lấy thuốc cho khách quen nên giao Bảo giữ. Tôi phụ nữ, tôi còn không có chìa — mở tủ độc làm gì, lỡ cháu nhỏ nghịch phải thì chết." },
            { w: "suspect", t: "Linh cũng không có. Nó là điều dưỡng nhưng thuốc độc của nhà thuốc này, cha nó khóa riêng từ ngày mở tiệm." },
            { w: "narrator", t: "Vậy đường tiếp cận thạch tín hợp lệ chỉ có hai người: nạn nhân — và người con rể thân tín." }
          ]
        },
        {
          id: "mai_secret", label: "Đưa giấy kiểm kê — bà biết chuyện tiền bạc từ khi nào?", present: true, requiresEvidence: "memo", lockedHint: "Cần tìm thấy giấy ghi kiểm kê trong sổ quỹ rồi mới đối chất được.",
          responses: [
            { w: "you", t: "Thưa bà, ông Phúc ghi rõ sẽ kiểm kê với Bảo lúc 9 giờ sáng nay, có cả bà chứng kiến. Bà biết chuyện thâm hụt từ khi nào?" },
            { w: "suspect", t: "(Im lặng rất lâu) …Tuần trước tôi phát hiện hai hóa đơn không khớp. Tôi nói với ông ấy, ông ấy bảo đợi cuối tuần họp gia đình, cho thằng Bảo cơ hội tự nói. Nó lấy tiền trả nợ đánh bạc bên ngoài. Tôi… tôi giấu các anh vì xấu hổ, vì sợ con Linh biết chuyện lại buồn." },
            { w: "suspect", t: "Ông ấy thương nó như con ruột. Tối qua ông ấy còn nói: “Đứa trẻ lỡ lầm, mai nó nhận lỗi, vợ chồng mình cho nó trả dần. Đừng làm ầm lên.” Tôi không ngờ, không ngờ một đêm lại thành ra thế này." },
            { w: "narrator", t: "Bà Mai đã giấu chuyện biển thủ — nhưng điều đó biến bà thành người che giấu, không phải kẻ giết người. Ngược lại, nó xác nhận Bảo biết cuộc kiểm kê sáng nay sẽ lộ tẩy." }
          ], flag: "maiSecret"
        },
        {
          id: "mai_window", label: "Đưa dấu vết cửa sổ — bà có nghe tiếng gì lúc tối?", present: true, requiresEvidence: "windowMark", lockedHint: "Hãy khám cửa sổ phòng bào chế trước.",
          responses: [
            { w: "you", t: "Cửa sổ phòng bào chế có dấu mở từ bên ngoài. Tối qua lúc khoảng hai mươi hai mươi tư, bà có nghe tiếng động gì không?" },
            { w: "suspect", t: "…Có. Tôi nghe một tiếng “cạch” rất nhẹ ở phía sau nhà, ngay lúc tôi vừa lên phòng khách chưa được bao lâu. Tôi cứ tưởng ông Phúc mở cửa sổ cho thoáng, hoặc mèo hoang nhảy qua mái." },
            { w: "suspect", t: "Ông ấy cấm vào phòng lúc kiểm sổ, tôi cũng không xuống xem. Tội lỗi của tôi là ở tiếng cạch đó mà không xuống." },
            { w: "narrator", t: "Tiếng “cạch” lúc khoảng 20:24 khớp chính xác với camera hẻm sau — và với khung giờ duy nhất hung thủ có thể ra tay." }
          ], flag: "maiHeardWindow"
        }
      ]
    },
    {
      id: "linh", name: "Đỗ Khánh Linh", role: "Con gái nạn nhân · Điều dưỡng trưởng · 34 tuổi", color: "#2f6f7a", initials: "KL",
      summary: "Muốn bán mặt tiền nhà thuốc để trả nợ cho cha và mở phòng khám nhỏ ở quê. Vừa cãi nhau với cha tối qua, nhưng cũng là người nhận cuộc gọi cuối cùng của ông.",
      topics: [
        {
          id: "linh_visit", label: "Chiều qua cô đến nhà và mang theo gì?",
          responses: [
            { w: "you", t: "Cô đến nhà tối qua lúc mấy giờ, mang theo những gì?" },
            { w: "suspect", t: "Khoảng mười bảy bốn mươi tôi ghé qua. Tôi mang hộp bánh đậu xanh tự làm — cha tôi thích bánh đó từ nhỏ. Tôi ăn thử một cái, còn lại để trên bàn bếp, cha tôi ăn một cái lúc uống trà chiều." },
            { w: "suspect", t: "Tôi rời nhà mười chín giờ năm phút để đi trực. Tôi không mang theo thứ gì của nhà cả, cũng không quay lại." }
          ]
        },
        {
          id: "linh_argument", label: "Cô cãi với cha về chuyện gì?",
          responses: [
            { w: "you", t: "Hàng xóm nghe cô và ông Phúc to tiếng tối qua." },
            { w: "suspect", t: "Tôi xin cha bán mặt tiền nhà thuốc, trả khoản nợ hai trăm triệu cho chú Tuấn, phần còn lại mở phòng khám nhỏ ở quê cho tôi. Cha tôi giữ nghề ba đời, ông bảo bán nhà là bán tổ tiên. Chúng tôi cãi nhau to, tôi khóc rồi bỏ đi trực." },
            { w: "suspect", t: "Đúng là tôi muốn bán nhà. Nhưng giết cha mình để bán nhà ư? Hai trăm triệu nợ của cha, nếu cha mất, người thừa kế trả nợ thay chứ không phải được hưởng. Các anh nghĩ lại xem có hợp lý không." }
          ]
        },
        {
          id: "linh_cake", label: "Đưa kết quả xét nghiệm bánh", present: true, requiresEvidence: "labTea", lockedHint: "Cần có kết quả xét nghiệm mẫu trà và bánh trước.",
          responses: [
            { w: "you", t: "Xét nghiệm cho thấy hộp bánh của cô sạch độc. Cô có bất ngờ không?" },
            { w: "suspect", t: "Không. Bánh tôi tự làm ở nhà, nguyên liệu mua siêu thị, có hóa đơn đầy đủ. Tôi ăn một cái ngay tại bếp trước mặt mẹ tôi." },
            { w: "suspect", t: "Nếu các anh nghi bánh có độc, giờ đã có câu trả lời rồi. Tôi chỉ mong các anh tìm ra thứ thực sự giết cha tôi." }
          ]
        },
        {
          id: "linh_shift", label: "Cô có bằng chứng ở bệnh viện không?", grantsEvidence: "shiftLog",
          responses: [
            { w: "you", t: "Từ lúc rời nhà đến sáng, cô ở đâu? Có gì chứng minh không?" },
            { w: "suspect", t: "Tôi trực đêm ở khoa hồi sức. Tôi chấm vân tay nhận ca lúc hai mươi giờ hai phút — bảng chấm công và camera hành lang bệnh viện đều lưu lại. Tôi ở bệnh viện đến sáu giờ sáng, đồng nghiệp trực cùng ca đều thấy tôi." },
            { w: "suspect", t: "Kho thuốc của bệnh viện chúng tôi quản lý rất chặt, kiểm kê đủ hết, không thiếu thạch tín. Thuốc độc của cha tôi ở tủ riêng trong nhà — tôi còn không có chìa khóa tủ đó." },
            { w: "narrator", t: "Bảng trực và dấu chấm vân tay 20:02 loại Linh khỏi hiện trường trong toàn bộ khung giờ gây án." }
          ]
        },
        {
          id: "linh_call", label: "Cuộc gọi 20:42 của cha cô", requiresEvidence: "phoneLog", lockedHint: "Hãy kiểm tra nhật ký điện thoại ở hiện trường trước.",
          responses: [
            { w: "you", t: "Nhật ký ghi ông Phúc gọi cho cô lúc 20 giờ 42, nói chuyện năm phút. Cô kể lại không?" },
            { w: "suspect", t: "Cha tôi gọi vào máy trực của khoa. Giọng ông khàn đặc, ho liên tục, bảo “chắc cảm, mai kiểm kê xong rồi tính chuyện bán nhà”. Tôi bảo ông gọi mẹ tôi hoặc cấp cứu ngay, ông cười bảo chỉ mệt thôi." },
            { w: "suspect", t: "Tôi không ngờ đó là cuộc gọi cuối cùng. Nếu lúc đó tôi biết ông trúng độc… Tôi đã bắt ông gọi cấp cứu rồi." }
          ], flag: "linhCallDone"
        }
      ]
    },
    {
      id: "bao", name: "Trần Quốc Bảo", role: "Con rể · Dược sĩ phụ việc · 32 tuổi", color: "#8a5a24", initials: "QB",
      summary: "Làm việc ở nhà thuốc mười năm, được ông Phúc tin như con ruột. Giữ chìa dự phòng tủ thuốc độc và là người cuối cùng được nạn nhân giao việc kiểm kê.",
      topics: [
        {
          id: "bao_shift", label: "Anh làm việc đến mấy giờ tối qua?", flag: "baoShiftDone",
          responses: [
            { w: "you", t: "Tối qua anh ở tiệm đến khi nào?" },
            { w: "suspect", t: "Mười chín giờ ba mươi tôi giao ca rồi về nhà riêng cách đây tám trăm mét. Bố Phúc dặn sáng mai chín giờ kiểm kê sổ sách cùng bố, tôi còn đùa là mai dậy sớm nấu cháo cho bố." },
            { w: "suspect", t: "Tối đó tôi ở nhà một mình, ăn mì, chơi game, mười một giờ đi ngủ. Không ai làm chứng, nhưng tôi thật sự không quay lại nhà thuốc." },
            { w: "narrator", t: "Lời khai của Bảo hoàn toàn một chiều: không ai xác nhận anh ở nhà — và hiện trường cùng camera có thể kiểm chứng điều ngược lại." }
          ]
        },
        {
          id: "bao_keys", label: "Ai giữ chìa tủ thuốc độc?", 
          responses: [
            { w: "you", t: "Anh có chìa dự phòng tủ thuốc độc từ năm nào?" },
            { w: "suspect", t: "Từ hai nghìn không trăm hai mươi ba. Bố Phúc giao tôi giữ phòng khi bố đi vắng cần lấy thuốc gấp. Thạch tín mỗi tháng kiểm một lần, tôi cũng là người ghi nhật ký phụ." },
            { w: "suspect", t: "Chìa đó tôi để trong ngăn kéo bàn làm việc ở tiệm, ai trong tiệm cũng biết. Muốn lấy thuốc từ tủ cũng phải có bố ở đó ký xuất." },
            { w: "narrator", t: "Bảo thừa nhận là người duy nhất ngoài nạn nhân có đường vào tủ độc — dù cố nhấn mạnh “phải có người ký”." }
          ]
        },
        {
          id: "bao_memo", label: "Đưa giấy kiểm kê — anh sắp bị lộ chuyện tiền", present: true, requiresEvidence: "memo", lockedHint: "Cần tìm thấy giấy kiểm kê trong sổ quỹ trước.",
          responses: [
            { w: "you", t: "Ông Phúc ghi rõ 9 giờ sáng nay kiểm kê với anh vì hai hóa đơn không khớp kho. Anh biết tin này từ khi nào?" },
            { w: "suspect", t: "(Giật mình) Bố… bố có nói tối qua trước khi tôi về. Bố bảo kiểm kê bình thường thôi, sai đâu sửa đó. Tôi định thú nhận rồi trả dần — một trăm tám mươi hai triệu tôi vay nóng trả bớt, có gì đâu mà phải… phải làm chuyện đó." },
            { w: "suspect", t: "Tôi nợ nần bên ngoài thật, nhưng chưa từng động đến chuyện giết người. Các anh đừng vì chuyện tiền mà đổ tội cho tôi." },
            { w: "narrator", t: "Bảo thừa nhận biết lịch kiểm kê và việc thâm hụt — nhưng một mực phủ nhận giết người. Động cơ đã rõ; còn lại là cơ hội và thủ đoạn." }
          ], flag: "baoMotiveAdmitted"
        },
        {
          id: "bao_camera", label: "Đưa ảnh camera 20:24 — anh quay lại tiệm", present: true, requiresEvidence: "camera", lockedHint: "Cần trích xuất được camera hẻm sau.",
          responses: [
            { w: "you", t: "Camera hẻm sau ghi anh — đồng hồ bạc mặt xanh, giày trắng viền đỏ — vào lúc 20 giờ 24, tức gần một giờ sau khi anh nói đã về nhà." },
            { w: "suspect", t: "Đồng hồ bạc thì đầy đường, giày trắng ai cũng đi. Mặt bị mũ che, các anh không có căn cứ nói là tôi." },
            { w: "narrator", t: "Bảo chối trước bằng chứng chưa đủ rõ mặt. Hãy tiếp tục đối chất bằng vân tay, găng tay và then cửa sổ — từng mảnh sẽ khóa dần đường lui của anh ta." },
            { w: "suspect", t: "(Sau khi xem kỹ ảnh) …Được rồi. Tối đó tôi có quay lại lấy điện thoại để quên ở tiệm. Tôi vào cửa sau, đứng ở bếp chừng năm phút rồi về. Bố Phúc đã khóa trong phòng bào chế, tôi không vào phòng ông ấy. Tôi thề." }
          ], flag: "baoReturned"
        },
        {
          id: "bao_finger", label: "Đưa dấu vân tay trên tách", present: true, requiresEvidence: "fingerprint", lockedHint: "Cần có kết quả vân tay trên tách trà.",
          responses: [
            { w: "you", t: "Dấu vân tay của anh in rõ trên tách trà của ông Phúc. Anh nói đã về từ mười chín giờ ba mươi và không chạm vào tách tối qua?" },
            { w: "suspect", t: "Vân tay thì đâu có ghi ngày giờ. Buổi sáng tôi rửa tách cho bố, cầm vào cầm ra bao nhiêu lần. Mẹ Mai cũng cầm. Các anh không thể vì một dấu tay mà nói tôi bỏ độc." },
            { w: "narrator", t: "Giải thích này nghe có lý — nếu tách được rửa hay dùng lại trong ngày. Nhưng bà Mai khai tách úp trên kệ từ tối hôm trước và chỉ bà lấy ra lúc 20:10. Dấu tay một mình chưa kết tội được, nó chỉ khóa chặt khi đặt cạnh camera." }
          ], flag: "baoFingerClaim"
        },
        {
          id: "bao_glove", label: "Đưa găng tay dính bột trắng", present: true, requiresEvidence: "glove", lockedHint: "Cần tìm thùng rác hẻm sau trước.",
          responses: [
            { w: "you", t: "Thùng rác hẻm sau có găng tay anh thường dùng ở tiệm dính bột thạch tín, cạnh đó là lọ rỗng của tủ độc. Anh giải thích thế nào?" },
            { w: "suspect", t: "Găng tay phòng bào chế ngày nào chẳng vứt thùng rác sau. Buổi sáng tôi vệ sinh tủ thuốc, tay dính bột thuốc các loại, vứt găng đi là bình thường." },
            { w: "suspect", t: "Còn cái lọ kia… tôi không biết. Tôi không vứt thứ đó." },
            { w: "narrator", t: "Bảo đẩy mọi vật chứng thành “chuyện ban ngày”. Nhưng camera cho thấy có người rời hẻm lúc 20:31 với vật vo tròn trên tay — ngay trước khi nạn nhân bắt đầu lên cơn." }
          ], flag: "baoGloveClaim"
        },
        {
          id: "bao_window", label: "Đưa dấu vết cửa sổ — anh từng sửa then này", present: true, requiresEvidence: "windowMark", lockedHint: "Cần khám cửa sổ trước.",
          responses: [
            { w: "you", t: "Then cửa sổ lỏng, mở được từ ngoài nếu dập nhẹ mà không chốt chặt. Người sửa then này hồi tháng chín là anh — đúng không?" },
            { w: "suspect", t: "Đúng là tôi sửa. Tôi cũng nói với bố là phải thay bản lề, bố bảo để cuối tháng thay. Cửa sổ đó cả xóm đều biết lỏng, không phải bí mật gì của riêng tôi." },
            { w: "suspect", t: "Tôi quay lại lấy điện thoại ở cửa sau rồi đi luôn. Tôi không mở cửa sổ, không vào phòng." },
            { w: "narrator", t: "Hắn ta thừa nhận biết điểm yếu cửa sổ và thừa nhận quay lại tiệm đêm qua — hai lời thừa nhận vốn mâu thuẫn với lời khai đầu tiên “về thẳng nhà lúc 19:30”." }
          ], flag: "baoWindowClaim"
        }
      ]
    },
    {
      id: "tuan", name: "Vũ Minh Tuấn", role: "Đối tác phân phối · Chủ nợ 200 triệu · 49 tuổi", color: "#4a5d3a", initials: "MT",
      summary: "Công khai cãi nhau với nạn nhân về khoản nợ 200 triệu ngay buổi chiều gây án. Động cơ bề mặt lớn nhất — nhưng cũng dễ kiểm chứng nhất.",
      topics: [
        {
          id: "tuan_debt", label: "Anh cãi nhau với ông Phúc chuyện gì?",
          responses: [
            { w: "you", t: "Chiều qua anh đến tiệm và to tiếng với ông Phúc. Chuyện gì?" },
            { w: "suspect", t: "Hai trăm triệu tiền thuốc quý ông ấy nợ tôi từ tháng trước, hẹn mãi không trả. Tôi là nhà phân phối, tổng kho cũng ép tôi. Tôi nói thẳng: cuối tuần không trả thì tôi kiện và dừng cung ứng." },
            { w: "suspect", t: "Tôi bực thật, có chửi thật. Nhưng ông Phúc mà chết, hai trăm triệu của tôi lấy ai trả? Tôi đến đòi nợ chứ không đến giết con nợ." }
          ]
        },
        {
          id: "tuan_alibi", label: "Sau 18:35 anh ở đâu?", grantsEvidence: "cafeBill",
          responses: [
            { w: "you", t: "Anh rời tiệm lúc mười tám giờ ba mươi lăm. Sau đó anh ở đâu?" },
            { w: "suspect", t: "Tôi qua Café Lành ngồi với thằng Hải, từ mười chín giờ đến hơn hai mươi mốt giờ bốn mươi lăm mới tính tiền về. Hóa đơn đây, ảnh tôi đăng lúc hai mươi giờ mười sáu cũng ở quán." },
            { w: "suspect", t: "Quán cách nhà thuốc Phúc Thọ sáu cây số, nhân viên quán đều nhớ mặt tôi. Tôi còn gọi video với hai đối tác ở tổng kho lúc tám giờ tối." },
            { w: "narrator", t: "Ngoại phạm của Tuấn được chống đỡ bằng hóa đơn, định vị ảnh và nhân chứng độc lập — chặt hơn bất kỳ lời khai nào trong vụ án này." }
          ]
        },
        {
          id: "tuan_invoice", label: "Đưa hai hóa đơn giả — công ty anh có giao hàng không?", present: true, requiresEvidence: "ledger", lockedHint: "Cần xem sổ quỹ và hai hóa đơn bị khoanh đỏ trước.",
          responses: [
            { w: "you", t: "Sổ quỹ ghi hai khoản trả công ty Thiên Minh của anh: 96 triệu ngày 12 tháng 9 và 86 triệu ngày 28 tháng 10. Anh có giao hai lô hàng đó không?" },
            { w: "suspect", t: "(Xem kỹ) Không bao giờ. Tháng chín, tháng mười Thiên Minh không giao lô nào cho Phúc Thọ cả. Chữ ký trên hóa đơn nhái giống chữ ký tôi thật — nhưng con dấu này là dấu cũ màu xanh, công ty tôi đổi sang dấu đỏ từ tháng tám." },
            { w: "suspect", t: "Mà nói thật, ông Phúc gọi cho tôi hôm mười ba hỏi về hai hóa đơn này. Ông ấy nghi có người trong tiệm làm giả. Tôi tưởng ông ấy đùa." },
            { w: "narrator", t: "Tuấn xác nhận hóa đơn là giả và cho biết nạn nhân đã nghi ngờ từ 13/11. Kẻ giả mạo phải là người có quyền ký xuất hàng trong tiệm — không phải chủ hàng bên ngoài." }
          ], flag: "tuanInvoiceDone"
        }
      ]
    }
  ],

  boardConnections: [
    { id: "tea-after-pour", a: "labTea", b: "cupShelf", label: "Độc ở tách riêng", insight: "Ấm trà và chén bà Mai sạch, còn tách nạn nhân nhiễm độc: chất độc được thêm sau khi rót." },
    { id: "arsenic-access", a: "cabinetLog", b: "glove", label: "Đường lấy thạch tín", insight: "Ô thạch tín 50g bị lấy cùng lọ rỗng và găng tay nhiễm độc: vật chứng từ tủ thuốc nối tới lối hẻm." },
    { id: "time-and-touch", a: "camera", b: "fingerprint", label: "Thời điểm và dấu chạm", insight: "Camera đặt người quay lại vào đúng khung giờ; dấu vân tay của Bảo nằm trên tách sau khi Mai rời phòng." },
    { id: "entry-route", a: "camera", b: "windowMark", label: "Lối vào hẻm sau", insight: "Camera ghi người vào hẻm; then cửa sổ lỏng là lối tiếp cận phù hợp với hiện trường khóa trong." },
    { id: "fraud-deadline", a: "ledger", b: "memo", label: "182 triệu và hạn kiểm kê", insight: "Sổ quỹ cho thấy khoản thiếu; giấy hẹn đặt cuộc kiểm kê sáng hôm sau trước mặt bà Mai." },
    { id: "tuan-alibi", a: "cafeBill", b: "camera", label: "Đối chiếu ngoại phạm Tuấn", insight: "Hóa đơn và nhân chứng quán café đặt Tuấn ở nơi khác trong lúc camera ghi người tại hẻm sau." },
    { id: "linh-alibi", a: "shiftLog", b: "phoneLog", label: "Cuộc gọi và ca trực Linh", insight: "Log bệnh viện đặt Linh ở ca trực; cuộc gọi 20:42 là cuộc gọi cô nhận từ cha, không phải bằng chứng cô có mặt tại tiệm." }
  ],

  deductions: [
    {
      id: "dq1", title: "Chất độc được đưa vào bằng cách nào?",
      intro: "Nạn nhân uống trà sâm ông Phúc mỗi tối, triệu chứng xuất hiện trước cuộc gọi 20:42. Nhưng độc chỉ nằm trong một chỗ duy nhất. Chỗ nào?",
      evidenceRefs: ["labTea", "cupShelf", "bodyReport"],
      options: [
        { text: "Bỏ vào ấm trà sâm lúc bà Mai pha lúc 20:10", wrong: "Nếu độc nằm trong ấm, chén của bà Mai uống cùng ấm lúc 20:15 cũng phải nhiễm độc — nhưng xét nghiệm cho thấy chén của bà sạch. Mâu thuẫn này loại trừ ấm trà." },
        { text: "Tẩm vào một chiếc bánh đậu xanh Linh mang đến", wrong: "Hộp bánh đã được xét nghiệm và sạch độc; chính Linh cũng ăn thử một chiếc tại bếp trước mặt bà Mai mà không hề hấn gì." },
        { text: "Khuấy riêng vào tách của ông Phúc, sau khi bà Mai đã bưng tách vào phòng và rời khỏi đó", correct: true, explain: "Chỉ tách của nạn nhân có thạch tín hàm lượng cao, trong khi ấm và chén của bà Mai sạch. Điều đó chỉ có thể xảy ra nếu chất độc được bỏ vào tách riêng sau khi trà đã rót xong — trong khoảng bà Mai rời phòng (20:14) và nạn nhân uống, trước cuộc gọi khàn giọng lúc 20:42." },
        { text: "Có sẵn trong thang thuốc bổ ông uống buổi sáng", wrong: "Ông Phúc hoàn toàn khỏe mạnh cả ngày 14/11, làm việc và cãi nhau bình thường vào buổi chiều. Độc buổi sáng không thể cho thời gian tử vong 21:05–21:35 với liều cấp tính như vậy." }
      ]
    },
    {
      id: "dq2", title: "Ai có thể lấy thạch tín từ tủ độc?",
      intro: "Một lọ thạch tín 50g biến mất khỏi tủ khóa riêng, nhật ký xuất bị tẩy xóa. Chỉ một người ngoài nạn nhân có đường tiếp cận hợp lệ. Đó là ai?",
      evidenceRefs: ["cabinetLog", "glove"],
      options: [
        { text: "Tuấn — chủ nợ đang nóng giận", wrong: "Tuấn là người ngoài, không có chìa tủ độc và không bao giờ được vào khu vực kho thuốc. Giận dữ không mở được ổ khóa." },
        { text: "Linh — con gái làm nghề y", wrong: "Linh làm điều dưỡng nên biết về độc dược, nhưng cô không có chìa tủ độc của nhà thuốc và kho thuốc bệnh viện của cô không thiếu một gram thạch tín nào." },
        { text: "Bà Mai — người pha trà và thừa kế tài sản", wrong: "Bà Mai chính miệng xác nhận bà không có chìa tủ độc, chưa từng mở tủ. Bà cũng uống cùng ấm trà mà vẫn an toàn — nếu bà là hung thủ lấy độc, dấu vết sẽ nằm ở ấm, không phải chỉ ở tách của chồng." },
        { text: "Bảo — người giữ chìa dự phòng tủ độc từ năm 2023", correct: true, explain: "Chỉ ông Phúc và Bảo giữ chìa tủ độc. Lọ rỗng tìm thấy ở thùng rác hẻm sau chứa đúng lượng 50g vừa mất. Bảo còn thừa nhận chính anh ta là người ghi nhật ký xuất thuốc phụ — trùng khớp với dòng bị tẩy xóa ngày 13/11." }
      ]
    },
    {
      id: "dq3", title: "Ai có mặt trong khoảng thời gian gây án?",
      intro: "Bà Mai rời phòng lúc 20:14. Nạn nhân uống tách độc trước 20:42. Trong 28 phút đó, ai là người có mặt tại hiện trường?",
      evidenceRefs: ["camera", "fingerprint", "windowMark", "phoneLog", "cafeBill", "shiftLog"],
      options: [
        { text: "Tuấn quay lại từ quán café", wrong: "Hóa đơn Café Lành, ảnh định vị lúc 20:16 và nhân chứng của quán đặt Tuấn cách hiện trường sáu cây số cho đến 21:42. Anh ta không thể xuất hiện ở hẻm sau lúc 20:24." },
        { text: "Linh lẻn về từ bệnh viện", wrong: "Linh chấm vân tay nhận ca trực lúc 20:02 ở bệnh viện tỉnh và ở đó liên tục đến sáng. Cô rời nhà từ 19:05 — trước cả khi trà được pha." },
        { text: "Bảo quay lại lúc 20:24 như camera ghi hình, vào qua cửa sổ mà anh ta từng sửa then", correct: true, explain: "Camera ghi người đội mũ đeo đồng hồ bạc — trang phục đúng của Bảo — vào hẻm lúc 20:24, rời đi 20:31. Dấu vân tay của Bảo nằm trên tách, găng tay dính thạch tín bị vứt ở hẻm sau, và Bảo là người duy nhất biết then cửa sổ lỏng mở được từ ngoài. Tất cả nằm gọn trong khoảng 20:14–20:42." },
        { text: "Không ai cả — ông Phúc tự đầu độc mình", wrong: "Ông Phúc không có lý do tự tử, sức khỏe bình thường, và dấu vân tay cùng găng tay vứt ở hẻm sau đều thuộc về người thứ hai. Tự tử không giải thích được camera, lọ rỗng bị giấu hay dòng nhật ký bị tẩy." }
      ]
    },
    {
      id: "dq4", title: "Động cơ và kế hoạch của hung thủ là gì?",
      intro: "Ai có lợi nhất từ cái chết này — và ai có một đêm duy nhất để ngăn sự thật bị phơi bày vào sáng hôm sau?",
      evidenceRefs: ["ledger", "memo", "cafeBill"],
      options: [
        { text: "Tuấn giết để xóa khoản nợ 200 triệu", wrong: "Ông Phúc chết thì số nợ càng không ai trả; Tuấn còn có ngoại phạm chặt chẽ và chính anh ta là người vạch trần hóa đơn giả giúp điều tra." },
        { text: "Linh giết cha để được bán nhà thuốc", wrong: "Bán nhà cần chữ ký của cha khi còn sống; cha chết, tài sản vướng thừa kế và khoản nợ vẫn còn đó. Linh cũng có ngoại phạm bệnh viện không thể xuyên thủng." },
        { text: "Bảo biển thủ 182 triệu và sắp bị kiểm kê phơi bày sáng 15/11 — hắn giết để trì hoãn, đồng thời giá họa cho Tuấn vừa cãi nhau với nạn nhân buổi chiều", correct: true, explain: "Hai hóa đơn giả của công ty Tuấn, khoản thâm hụt đúng 182 triệu, giấy kiểm kê 9h sáng nay có mặt bà Mai làm chứng — Bảo chỉ còn một đêm. Cái chết của ông Phúc lúc này sẽ khép lại sổ sách, buộc mọi nghi ngờ đổ về người chủ nợ vừa to tiếng buổi chiều, và Bảo còn nhắn tin chúc ngủ ngon lúc 21:15 như thể chưa từng quay lại." },
        { text: "Bà Mai giết chồng để hưởng thừa kế", wrong: "Bà Mai không có đường lấy thạch tín, trình tự pha trà của bà được chén sạch và kệ tách xác nhận, và bà là người đầu tiên phá cửa kêu cứu. Bí mật thật sự của bà là biết chuyện Bảo biển thủ — bà che giấu, không phải bà gây án." }
      ]
    }
  ],

  accusation: {
    killers: [
      { id: "bao", name: "Trần Quốc Bảo", desc: "Con rể, dược sĩ phụ việc, giữ chìa tủ độc" },
      { id: "tuan", name: "Vũ Minh Tuấn", desc: "Đối tác phân phối, chủ nợ 200 triệu" },
      { id: "linh", name: "Đỗ Khánh Linh", desc: "Con gái nạn nhân, điều dưỡng trưởng" },
      { id: "mai", name: "Nguyễn Thu Mai", desc: "Vợ nạn nhân, người pha trà mỗi tối" }
    ],
    methods: [
      { id: "teaDrop", name: "Khuấy thạch tín vào riêng tách trà của ông Phúc", desc: "Sau khi bà Mai rời phòng, trước 20:42, từ lọ lấy trộm trong tủ độc" },
      { id: "pot", name: "Bỏ độc vào ấm trà sâm lúc pha", desc: "Bà Mai pha lúc 20:10 — cả hai người uống cùng ấm" },
      { id: "cake", name: "Tẩm độc vào bánh đậu xanh", desc: "Hộp bánh Linh mang đến lúc 17:40" },
      { id: "morning", name: "Đầu độc thang thuốc buổi sáng", desc: "Liều uống từ sáng 14/11" }
    ],
    motives: [
      { id: "theft", name: "Che giấu biển thủ 182 triệu sắp bị kiểm kê sáng 15/11, giá họa cho Tuấn", desc: "Hóa đơn giả 12/9 & 28/10, giấy hẹn kiểm kê 9h" },
      { id: "debt", name: "Xóa khoản nợ 200 triệu", desc: "Tuấn đòi nợ và cãi nhau lúc 18:10" },
      { id: "sellHouse", name: "Giành quyền bán nhà thuốc", desc: "Linh tranh cãi với cha chiều cùng ngày" },
      { id: "inherit", name: "Hưởng thừa kế tài sản", desc: "Người vợ được thừa kế toàn bộ nhà thuốc" }
    ],
    correct: { killer: "bao", method: "teaDrop", motive: "theft" },
    feedback: {
      killerWrong: "Kết luận về hung thủ chưa khớp với bằng chứng ngoại phạm. Hãy đối chiếu lại: ai có chìa tủ độc, ai xuất hiện trong camera 20:24, và hai người (Tuấn, Linh) có bằng chứng ở nơi khác trong khung giờ đó đến mức nào?",
      methodWrong: "Cách thức chưa đúng. Chất độc chỉ nằm trong tách của nạn nhân — không nằm trong ấm, không nằm trong bánh. Hãy nghĩ xem tách đó được rót lúc nào, ai chạm vào nó sau đó, và nạn nhân uống nó trước mấy giờ.",
      motiveWrong: "Động cơ chưa thuyết phục. Hãy xem lại sổ quỹ: điều gì sắp xảy ra vào 9 giờ sáng 15/11, ai sẽ bị lộ, và lựa chọn “giá họa” nào có sẵn ngay trong buổi chiều hôm đó?"
    }
  },

  reveal: {
    title: "“Tôi chỉ định làm bố đau bụng…”",
    introduction: "Trước đầy đủ chứng cứ — vân tay trên tách, thạch tín trong tủ độc chỉ anh ta có chìa, camera 20:24 anh ta chối quanh — Trần Quốc Bảo cúi đầu thừa nhận toàn bộ. Dưới đây là lời thú tội của anh ta và bản dựng lại vụ án từ chính những gì bạn đã suy luận.",
    reconstruction: [
      ["Tháng 9–10", "Bảo làm giả hai hóa đơn của công ty Thiên Minh, rút <b>182 triệu</b> từ quỹ tiệm để trả nợ đánh bạc bên ngoài. Ông Phúc chưa phát hiện."],
      ["13/11", "Ông Phúc phát hiện sổ quỹ không khớp kho, gọi cho Tuấn xác minh hóa đơn và ghi giấy hẹn <b>kiểm kê 9h sáng 15/11</b> trước mặt bà Mai. Bảo nghe thấy — và hoảng sợ."],
      ["Chiều 13/11", "Ngay sau khi nghe lén cuộc điện thoại đó, Bảo lén lấy <b>một lọ thạch tín 50g</b> từ tủ độc (anh ta giữ chìa dự phòng), tẩy xóa dòng nhật ký xuất thuốc ngày 13/11 và giấu lọ trong tủ đồ cá nhân ở tiệm để chờ cơ hội."],
      ["18:10", "Tuấn đến đòi nợ 200 triệu và cãi lớn với ông Phúc. Bảo nhìn thấy cơ hội giá họa: một người ngoài có động cơ công khai, một cái chết bất thường đêm đó sẽ tự động trỏ về Tuấn."],
      ["19:30", "Bảo giả vờ hết ca về nhà — nhưng thực chất chờ trong quán nước đầu ngõ, tính đường quay lại."],
      ["20:10–20:14", "Bà Mai pha trà sâm như mọi tối, bưng tách của chồng vào phòng bào chế, tự uống chén của mình ở bếp rồi lên lầu. Tách của ông Phúc lúc này <b>sạch độc</b>."],
      ["20:24", "Bảo từ hẻm sau mở cửa sổ bằng điểm lỏng then mà chính anh ta từng sửa, lén khuấy thạch tín vào tách trà. Dấu vân tay của anh ta in trên thành tách."],
      ["20:31", "Bảo rời hẻm, vứt găng tay dính bột và lọ rỗng xuống thùng rác đầu hẻm rồi về nhà. Camera ghi lại toàn bộ."],
      ["20:42", "Ông Phúc gọi cho Linh, giọng khàn đặc vì ngộ độc thạch tín bắt đầu phát tác. Ông gọi Bảo lúc 20:48 — Bảo không dám nghe."],
      ["21:05–21:35", "Ông Phúc tử vong. Lúc 21:15, Bảo nhắn tin chúc ông ngủ ngon và hẹn kiểm kê sáng mai — như thể chưa từng quay lại."],
      ["22:05", "Bà Mai phá cửa khóa trong, phát hiện thi thể, báo cảnh sát. Điểm yếu then cửa sổ và thùng rác hẻm sau là nơi sự thật bắt đầu lộ ra."]
    ],
    innocent: [
      ["Nguyễn Thu Mai", "Pha trà bằng cả thói quen 40 năm, không có chìa tủ độc, chén trà của bà sạch độc. Bí mật của bà — biết chuyện biển thủ mà giấu — là lỗi của một người mẹ/mẹ chồng yếu lòng, không phải của kẻ giết người. Bà là người đầu tiên phá cửa cầu cứu."],
      ["Đỗ Khánh Linh", "Cãi nhau về việc bán nhà là thật, nhưng bằng chứng ca trực và chấm vân tay 20:02 đặt cô ở bệnh viện suốt đêm; bánh cô mang đến sạch độc. Cô nhận cuộc gọi cuối cùng của cha khi đã không còn kịp cứu ông."],
      ["Vũ Minh Tuấn", "Đòi nợ gay gắt là thật, nhưng hóa đơn quán café, ảnh định vị và nhân chứng độc lập xác nhận anh ở cách hiện trường sáu cây số. Cái chết của con nợ còn hại anh hơn có lợi — và chính anh là người vạch trần hai hóa đơn giả mạo danh công ty mình."]
    ],
    outcome: "Trần Quốc Bảo bị bắt giữ và khởi tố về tội giết người cùng tội chiếm đoạt tài sản. Nhà thuốc Phúc Thọ đóng cửa một thời gian; bà Mai bàn giao sổ sách cho cơ quan điều tra, Linh quyết định giữ lại tiệm như một lời xin lỗi muộn gửi cha — sau khi khoản nợ của Tuấn được xử lý bằng tài sản thừa kế được công chứng rõ ràng."
  },

  confession: [
    "Phải… là tôi. Tôi lấy tiền của tiệm thật. Hai hóa đơn giả đó tôi làm từ tháng chín, phần vì nợ đánh bạc, phần vì tôi nghĩ bố Phúc tin tôi nên sẽ không bao giờ kiểm kỹ.",
    "Chiều 13 tháng 11 bố gọi chú Tuấn hỏi hai hóa đơn, tôi nghe được. Tôi biết sáng nay kiểm kê là xong đời tôi. Tôi đã định thú nhận… nhưng tôi sợ. Tôi sợ mất hết.",
    "Tôi lấy thạch tín từ chiều 13/11, giấu trong tủ đồ cá nhân ở tiệm, rồi tẩy dòng nhật ký xuất thuốc. Tối 14/11 tôi có về nhà thật đấy, nhưng đến hai mươi giờ hai mươi bốn phút tôi quay lại. Tôi biết cửa sổ then lỏng vì tôi từng sửa nó. Tôi mở cửa sổ, khuấy bột vào tách trà của bố lúc mẹ Mai đã lên lầu.",
    "Tôi chỉ định làm bố đau bụng, nhập viện vài ngày, cuộc kiểm kê hoãn lại, rồi tôi có thời gian trả tiền và đổ cho chú Tuấn vì chiều đó chú ấy cãi nhau với bố. Tôi không nghĩ liều đó… tôi thật sự không nghĩ bố sẽ chết.",
    "Bố gọi cho tôi lúc tám giờ bốn mươi tám, tôi không dám nghe. Tôi nhắn tin lúc chín giờ mười lăm giả vờ bình thường, rồi ở nhà chờ. Tôi sai rồi… tôi sai thật rồi."
  ]
};
