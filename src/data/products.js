// Nội dung các sản phẩm. Muốn sửa chữ thì sửa ở đây.
export const GROUPS = {
  'giao-duc': 'Quản lý Giáo dục',
  'nhan-su': 'Nhân sự & Cán bộ',
  'hoc-tap-so': 'Học tập số',
  'chuyen-doi-so': 'Chuyển đổi số',
  'khac': 'Hệ thống khác'
};

export const PRODUCTS = [
  {
    id: 'ams', icon: 'M4 21V8l8-5 8 5v13M9 21v-6h6v6M12 9v.01', code: 'AMS', name: 'Tuyển sinh đầu cấp', place: 'Cổng trường', group: 'giao-duc', color: '#0b5cff',
    title: 'Phần mềm Quản lý Tuyển sinh đầu cấp',
    short: 'Số hóa quy trình tuyển sinh Mầm non, Lớp 1, Lớp 6 và Lớp 10 trực tuyến, minh bạch theo địa bàn.',
    text: 'AMS số hóa toàn bộ quy trình tuyển sinh đầu cấp: quản lý thông tin, tiến hành tuyển sinh chuyên nghiệp, nhanh chóng với khả năng kiểm soát tốt, tránh những sai sót và tiêu cực.',
    list: ['Đăng ký hồ sơ trực tuyến, giảm tải thủ công', 'Phân tuyến tự động theo địa bàn và chỉ tiêu', 'Thống kê, báo cáo theo Sở GD&ĐT yêu cầu', 'Liên thông dữ liệu giữa Phòng GD và Sở GD&ĐT', 'Tra cứu kết quả trực tuyến cho phụ huynh'],
    stats: [['1.248', 'hồ sơ nộp'], ['956', 'đã xét duyệt'], ['15', 'trường liên thông']],
    img: 'images/san-pham-ams.jpg', alt: 'Ba máy tính hiển thị giao diện phần mềm tuyển sinh AMS',
    keys: 'ams tuyển sinh đầu cấp lớp 1 lớp 6 lớp 10 mầm non phân tuyến hồ sơ'
  },
  {
    id: 'dms', icon: 'M12 3a6 6 0 1 0 0 12a6 6 0 1 0 0-12M9 14l-1 7 4-2 4 2-1-7', code: 'DMS', name: 'Văn bằng chứng chỉ', place: 'Nhà văn bằng', group: 'giao-duc', color: '#19c3ee',
    title: 'Phần mềm Quản lý Văn bằng Chứng chỉ',
    short: 'Cấp phát văn bằng điện tử tích hợp mã QR và chữ ký số chuyên dùng để xác thực văn bằng.',
    text: 'Hệ thống DMS giúp liên thông dữ liệu đơn vị trực thuộc Phòng GD&ĐT đến Phòng GD&ĐT và trả kết quả cho đơn vị, đảm bảo tính chính xác, minh bạch trong quản lý văn bằng.',
    list: ['Cấp phát văn bằng, chứng chỉ điện tử có mã QR', 'Liên thông dữ liệu từ Trường lên Phòng, lên Sở', 'Tra cứu văn bằng trực tuyến cho công dân', 'Phòng chống giả mạo bằng chữ ký số'],
    stats: [['12.480', 'đã cấp'], ['100%', 'chính xác'], ['0', 'giả mạo']],
    img: 'images/san-pham-dms.jpg', alt: 'Laptop và điện thoại hiển thị hệ thống văn bằng DMS có mã QR',
    keys: 'dms văn bằng chứng chỉ bằng tốt nghiệp mã qr chữ ký số xác thực'
  },
  {
    id: 'tmis', tag: 'TT 14 và 20/2018', icon: 'M8 4H5v17h14V4h-3M8 2h8v4H8zM8 13l3 3 5-6', code: 'TMIS', name: 'Chuẩn nghề nghiệp', place: 'Dãy lớp học', group: 'giao-duc', color: '#0a2f8f',
    title: 'Phần mềm Đánh giá Chuẩn Hiệu trưởng và Giáo viên',
    short: 'Chuẩn hóa quy trình tự đánh giá và đánh giá ngoài theo Thông tư 14/2018 và Thông tư 20/2018.',
    text: 'TMIS thực hiện đánh giá chuẩn Hiệu trưởng và chuẩn nghề nghiệp Giáo viên đúng theo Thông tư của Bộ GD&ĐT, giúp các đơn vị thực hiện đúng quy định và tiết kiệm thời gian hành chính.',
    list: ['Áp dụng đúng Thông tư 14/2018 (Hiệu trưởng)', 'Đánh giá chuẩn nghề nghiệp GV theo Thông tư 20/2018', 'Tổng hợp kết quả tự động, gửi liên Phòng/Sở', 'Lưu trữ lịch sử đánh giá nhiều năm', 'In ấn phiếu đánh giá đúng mẫu quy định'],
    img: 'images/san-pham-tmis.jpg', alt: 'Hiệu trưởng và giáo viên cùng rà soát phiếu đánh giá',
    keys: 'tmis chuẩn hiệu trưởng giáo viên nghề nghiệp đánh giá thông tư 14 20'
  },
  {
    id: 'cbvc', tag: 'NĐ 90/2020/NĐ-CP', icon: 'M3 7h18v14H3zM9 7V3h6v4M9 12a1.5 1.5 0 1 0 0 3a1.5 1.5 0 1 0 0-3M6 18h6M15 12h3M15 16h3', code: 'CBVC', name: 'Hồ sơ Cán bộ', place: 'Nhà hồ sơ', group: 'nhan-su', color: '#8fd3ff',
    title: 'Phần mềm Quản lý Hồ sơ Cán bộ, Công chức, Viên chức',
    short: 'Quản lý tập trung hồ sơ nhân sự, quá trình công tác, nâng bậc lương và xếp loại theo NĐ 90/2020.',
    text: 'Hệ thống cung cấp bộ giải pháp hỗ trợ quản lý hồ sơ cán bộ, công chức viên chức và cảnh báo nâng bậc lương đúng hạn, đáp ứng đầy đủ quy định pháp lý hiện hành.',
    list: ['Lưu trữ hồ sơ cán bộ điện tử đầy đủ, an toàn', 'Cảnh báo tự động ngày đến hạn nâng bậc lương', 'Đánh giá phân loại cuối năm theo Nghị định 90/2020', 'Xuất báo cáo tổng hợp theo mẫu cơ quan quản lý', 'Theo dõi quá trình công tác, đào tạo, bồi dưỡng'],
    img: 'images/san-pham-cbvc.jpg', alt: 'Màn hình quản lý hồ sơ cán bộ CBVC trong văn phòng',
    keys: 'cbvc cán bộ công chức viên chức nhân sự nâng lương bậc lương hồ sơ nghị định 90'
  },
  {
    id: 'dti', tag: 'QĐ 4725/QĐ-BGDĐT', icon: 'M4 4v16h16M8 16v-4M12 16V8M16 16v-6', code: 'DTI', name: 'Đánh giá chuyển đổi số', place: 'Đài quan sát', group: 'chuyen-doi-so', color: '#0b1f4d',
    title: 'Phần mềm Đánh giá Chuyển đổi số trong Giáo dục',
    short: 'Đo lường, chấm điểm và theo dõi bộ chỉ số chuyển đổi số theo Quyết định 4725/QĐ-BGDĐT.',
    text: 'DTI (Digital Transformation Index) là hệ thống đánh giá mức độ chuyển đổi số của các cơ sở giáo dục, hỗ trợ cơ quan quản lý đo lường, phân tích và lập kế hoạch chuyển đổi số phù hợp với chiến lược quốc gia.',
    list: ['Bộ tiêu chí theo Khung tham chiếu Chuyển đổi số Bộ GD&ĐT', 'Tự đánh giá trực tuyến, giảm thời lượng báo cáo thủ công', 'Dashboard tổng hợp chỉ số DTI theo Phòng, Sở, Tỉnh', 'So sánh, xếp hạng các đơn vị trong cùng địa bàn', 'Xuất báo cáo DTI theo mẫu chuẩn và theo yêu cầu'],
    stats: [['48', 'đơn vị đã chấm'], ['69,3', 'DTI trung bình chung'], ['+14,2%', 'xu hướng tăng trưởng']],
    keys: 'dti chuyển đổi số chỉ số chấm điểm dashboard 4725 xếp hạng'
  },
  {
    id: 'edis', icon: 'M4 14h16v6H4zM7 14V4h7l3 3v7M2 11h20', code: 'EDIS', name: 'Số hóa lưu trữ', place: 'Xưởng số hóa', group: 'chuyen-doi-so', color: '#19b5e8',
    title: 'Phần mềm Quản lý và Số hóa Hồ sơ Lưu trữ',
    short: 'Kho lưu trữ điện tử an toàn, tìm kiếm toàn văn (OCR tiếng Việt) và phân quyền truy cập chặt chẽ.',
    text: 'EDIS (Electronic Document & Information System) là hệ thống quản lý và số hóa hồ sơ lưu trữ toàn diện, giúp cơ quan nhà nước và tổ chức giáo dục chuyển đổi tài liệu vật lý sang định dạng số.',
    list: ['Số hóa hàng loạt tài liệu giấy bằng scanner tích hợp', 'OCR nhận dạng văn bản, tìm kiếm toàn văn chính xác', 'Phân loại hồ sơ theo danh mục, thời hạn bảo quản', 'Phân quyền truy cập chi tiết theo vai trò và cấp độ', 'Tích hợp chữ ký số, đảm bảo tính pháp lý tài liệu điện tử'],
    img: 'images/san-pham-edis.jpg', alt: 'Máy quét chuyển hồ sơ giấy thành thư mục số',
    keys: 'edis số hóa lưu trữ ocr scan quét tài liệu hồ sơ giấy tìm kiếm'
  },
  {
    id: 'lms', icon: 'M12 6c-2-2-5-2-9-2v14c4 0 7 0 9 2 2-2 5-2 9-2V4c-4 0-7 0-9 2zM12 6v14', code: 'EBook, LMS, RMS', pin: 'LMS', name: 'Thư viện số và học trực tuyến', place: 'Thư viện', group: 'hoc-tap-so', color: '#0b5cff',
    title: 'Thư viện số, học trực tuyến và quản trị học liệu',
    short: 'Hệ sinh thái học liệu điện tử, bài giảng tương tác chuẩn SCORM và quản lý lớp học trực tuyến.',
    text: 'Ba sản phẩm dùng chung một kho học liệu, từ sách số, bài giảng trực tuyến đến hồ sơ tài liệu của nhà trường.',
    subs: [
      ['EBook', 'Thư viện phân cấp số', 'Quản lý kho sách số, học sinh và giáo viên mượn trả trực tuyến, thống kê lượt đọc theo khối lớp.', 'images/san-pham-ebook.jpg', 'Thư viện sách số trên máy tính bảng và laptop'],
      ['LMS', 'Hệ thống E-Learning', 'Hỗ trợ giảng dạy từ xa, bài giảng video chuẩn SCORM, kiểm tra đánh giá tự động và theo dõi tiến độ.', 'images/san-pham-lms.jpg', 'Hệ thống học trực tuyến trên laptop và máy tính bảng'],
      ['RMS', 'Lưu trữ và quản trị', 'Số hóa tệp tài liệu, phân quyền, tra cứu toàn văn tốc độ cao. Giảm thiểu khối lượng giấy và diện tích lưu trữ với bộ công cụ OCR tích hợp.', 'images/san-pham-rms.jpg', 'Hệ thống lưu trữ tài liệu RMS trên máy tính']
    ],
    keys: 'ebook lms rms thư viện sách học trực tuyến e-learning elearning scorm bài giảng học liệu'
  },
  {
    id: 'ems', icon: 'M12 9a3 3 0 1 0 0 6a3 3 0 1 0 0-6M12 9V3M12 21v-6M9 12H3M21 12h-6', code: 'EMS', name: 'Quản trị mở rộng', place: 'Trạm kết nối', group: 'khac', color: '#2fd6f5',
    title: 'Phần mềm phân loại và tích hợp SSO theo chuẩn Giáo dục',
    short: 'Module tùy biến quản lý cơ sở vật chất, thiết bị dạy học, đăng nhập SSO và nghiệp vụ địa phương.',
    text: 'Module tùy biến quản lý cơ sở vật chất, thiết bị dạy học và nghiệp vụ địa phương. Với SSO, người dùng đăng nhập một lần là vào được mọi hệ thống được cấp quyền.',
    list: ['Quản lý cơ sở vật chất và thiết bị dạy học', 'Đăng nhập một lần (SSO) cho cả hệ sinh thái', 'Tùy biến theo nghiệp vụ địa phương'],
    keys: 'ems sso đăng nhập một lần cơ sở vật chất thiết bị quản trị'
  }
];

export const findProduct = (id) => PRODUCTS.find((p) => p.id === id);

// Tên ngắn hiện trên nhãn và nút, ví dụ LMS thay cho “EBook, LMS, RMS”
export const shortName = (p) => p.pin || p.code;
