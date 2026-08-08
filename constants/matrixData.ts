import { Topic, CellData, KnowledgeUnit } from '../types';

const emptyCell: CellData = { questions: 0, score: 0 };

const createEmptyUnit = (name: string, requirements?: KnowledgeUnit['requirements']): KnowledgeUnit => {
    return {
        name,
        requirements,
        levels: {
            mc: { know: { ...emptyCell }, understand: { ...emptyCell }, apply: { ...emptyCell } },
            tf: { know: { ...emptyCell }, understand: { ...emptyCell }, apply: { ...emptyCell } },
            sa: { know: { ...emptyCell }, understand: { ...emptyCell }, apply: { ...emptyCell } },
            essay: { know: { ...emptyCell }, understand: { ...emptyCell }, apply: { ...emptyCell } },
        },
    };
};

export const grade10Data: Topic[] = [
  {
    topicName: 'Chủ đề 1. Máy tính và xã hội tri thức',
    units: [
      createEmptyUnit('Bài 1. Thông tin và xử lí thông tin', {
        know: 'Nêu được sự ưu việt của việc lưu trữ, xử lí và truyền thông tin bằng dữ liệu số.',
        understand: 'Phân biệt được thông tin và dữ liệu, nêu được ví dụ minh hoạ.',
        apply: 'Chuyển đổi được giữa các đơn vị xử lí thông tin: B, KB, MB….'
      }),
      createEmptyUnit('Bài 2. Vai trò của thiết bị thông minh và tin học đối với xã hội', {
        know: 'Nêu được ví dụ cụ thể về thiết bị thông minh.\nNhận biết được một vài thiết bị số thông dụng khác ngoài máy tính để bàn và Laptop.\nGiới thiệu các thành tựu nổi bật ở một số mốc thời gian để minh hoạ sự phát triển của ngành tin học.',
        understand: 'Trình bày được đóng góp cơ bản của tin học đối với xã hội, nêu được ví dụ minh hoạ.\nGiải thích được vai trò của những thiết bị thông minh đối với sự phát triển của xã hội và cuộc cách mạng công nghiệp 4.0\nGiải thích được các thiết bị đó cũng là những hệ thống xử lí thông tin.',
        apply: ''
      }),
      createEmptyUnit('Bài 3. Một số kiểu dữ liệu và dữ liệu kiểu văn bản', {
        know: 'Nêu được các loại thông tin và các kiểu dữ liệu gặp trong chương trình tin học phổ thông\nBiết được các bảng mã thông dụng ASCII và Unicode.',
        understand: 'Giải thích sơ lược về việc số hóa văn bản.',
        apply: ''
      }),
      createEmptyUnit('Bài 4. Hệ nhị phân và dữ liệu số nguyên', {
        know: 'Biết được hệ nhị phân và biểu diễn số nguyên trong máy tính',
        understand: 'Giải thích được ứng dụng của hệ nhị phân trong tin học',
        apply: ''
      }),
      createEmptyUnit('Bài 5. Dữ liệu lôgic', {
        know: 'Biết được giá trị và các phép toán logic AND, OR, NOT.\nBiết được biểu diễn dữ liệu logic',
        understand: '',
        apply: ''
      }),
      createEmptyUnit('Bài 6. Dữ liệu âm thanh và hình ảnh', {
        know: '',
        understand: 'Giải thích được việc số hóa âm thanh\nGiải thích được số hóa hình ảnh',
        apply: ''
      }),
      createEmptyUnit('Bài 7. Thực hành sử dụng thiết bị số thông dụng', {
        know: 'Biết được thiết bị số cá nhân thông dụng thường có những gì.\nBiết được một số tính năng tiêu biểu của thiết bị số cá nhân thông dụng',
        understand: '',
        apply: 'Khai thác sử dụng một số ứng dụng và dữ liệu trên các thiết bị di động như máy tính bảng (tablet), điện thoại thông minh (smartphone).'
      }),
    ],
  },
  {
    topicName: 'Chủ đề 2. Mạng máy tính và Internet',
    units: [
      createEmptyUnit('Bài 8. Mạng máy tính trong cuộc sống hiện đại', {
        know: 'Biết được một số công nghệ dựa trên Internet như dịch vụ điện toán đám mây hay kết nối vạn vật (IoT).',
        understand: 'Hiểu được sự khác biệt giữa mạng LAN và Internet',
        apply: 'Biết được những thay đổi về chất lượng cuộc sống, phương thức học tập và làm việc trong xã hội khi mạng máy tính được sử dụng rộng rãi'
      }),
      createEmptyUnit('Bài 9. An toàn trên không gian mạng', {
        know: 'Nêu được một vài cách phòng vệ khi bị bắt nạt trên mạng. Biết cách bảo vệ dữ liệu cá nhân.',
        understand: 'Nêu được những nguy cơ và tác hại khi tham gia các hoạt động trên internet một cách thiếu hiểu biết và bất cẩn. Trình bày được một số cách để phòng những tác hại đó.',
        apply: 'Trình bày được sơ lược về các phần mềm xấu (mã độc). Biết sử dụng một số cung cụ để phòng chống phần mềm xấu.'
      }),
      createEmptyUnit('Bài 10. Thực hành khai thác tài nguyên trên Internet', {
        know: '',
        understand: '',
        apply: 'Khai thác được một số dịch vụ và tài nguyên trên internet phục vụ học tập gồm: phần mềm dịch, kho học liệu mở.'
      }),
    ],
  },
  {
    topicName: 'Chủ đề 3. Đạo đức, pháp luật và văn hoá trong môi trường số',
    units: [
      createEmptyUnit('Bài 11. Ứng xử trên môi trường số. Nghĩa vụ tôn trọng bản quyền', {
        know: 'Biết được những vấn đề nảy sinh về đạo đức, pháp luật và văn hóa khi giao tiếp qua mạng trở nên phổ biến.',
        understand: 'Giải thích được một số nội dung pháp lí liên quan tới việc đưa tin lên mạng và tôn trọng bản quyền thông tin, sản phẩm số.',
        apply: ''
      }),
    ],
  },
  {
    topicName: 'Chủ đề 5. Giải quyết vấn đề với sự trợ giúp của máy tính',
    units: [
      createEmptyUnit('Bài 16. Ngôn ngữ lập trình bậc cao và Python', {
        know: 'Biết khái niệm ngôn ngữ lập trình bậc cao và ngôn ngữ lập trình bậc cao Python.',
        understand: 'Phân biệt được chế độ gõ lệnh trực tiếp và chế độ soạn thảo chương trình trong môi trường lập trình Python',
        apply: 'Biết cách tạo và thực hiện một chương trình Python.'
      }),
      createEmptyUnit('Bài 17. Biến và lệnh gán', {
        know: '',
        understand: '',
        apply: 'Biết cách thiết lập biến. Phân biệt được biến và từ khóa.\nBiết sử dụng lệnh gán và thực hiện một số phép toán trên kiểu số nguyên, số thực và xâu kí tự.'
      }),
      createEmptyUnit('Bài 18. Các lệnh vào ra đơn giản', {
        know: '',
        understand: '',
        apply: 'Biết và thực hiện được một số lệnh vào ra đơn giản\nThực hiện được một số chuyển đổi dữ liệu giữa các kiểu dữ liệu cơ bản'
      }),
      createEmptyUnit('Bài 19. Câu lệnh rẽ nhánh if', {
        know: '',
        understand: 'Biết và trình bày được các phép toán với kiểu dự liệu logic',
        apply: 'Biết sử dụng được lệnh rẽ nhánh if trong lập trình'
      }),
      createEmptyUnit('Bài 20. Câu lệnh lặp For', {
        know: 'Biết được chức năng của lệnh lặp for và cách dùng trong Python.',
        understand: '',
        apply: 'Biết được ý nghĩa của vùng giá trị tạo bởi lệnh ranger().'
      }),
      createEmptyUnit('Bài 21. Câu lệnh lặp while', {
        know: '',
        understand: '',
        apply: 'Thực hành được giải các bài toán sử dụng lệnh lặp While'
      }),
      createEmptyUnit('Bài 22. Kiểu dữ liệu danh sách', {
        know: '',
        understand: '',
        apply: 'Thực hành được một số phương thức đơn giản trên dữ liệu danh sách'
      }),
      createEmptyUnit('Bài 23. Một số lệnh làm việc với dữ liệu danh sách', {
        know: '',
        understand: '',
        apply: 'Thực hiện được một số phương thức thường dùng với danh sách'
      }),
      createEmptyUnit('Bài 24. Xâu kí tự', {
        know: '',
        understand: '',
        apply: 'Thực hiện được lệnh For trên xâu kí tự'
      }),
      createEmptyUnit('Bài 25. Một số lệnh làm việc với xâu kí tự', {
        know: '',
        understand: '',
        apply: 'Thực hiện được một số phương thức làm việc với xâu kí tự'
      }),
      createEmptyUnit('Bài 26. Hàm trong Python', {
        know: '',
        understand: '',
        apply: 'Thực hiện được việc tạo hàm và chương trình con'
      }),
      createEmptyUnit('Bài 27. Tham số của hàm', {
        know: '',
        understand: '',
        apply: 'Thực hiện được khởi tạo hàm tự định nghĩa có tham số'
      }),
      createEmptyUnit('Bài 28. Phạm vi của biến', {
        know: '',
        understand: '',
        apply: 'Biết và sử dụng được biến địa phương và biến tổng thể của chương trình có hàm'
      }),
      createEmptyUnit('Bài 29. Nhận biết lỗi chương trình', {
        know: '',
        understand: 'Biết và phân biệt được một số loại lỗi và sửa lỗi chương trình',
        apply: ''
      }),
      createEmptyUnit('Bài 30. Kiểm thử và gỡ lỗi chương trình', {
        know: 'Biết được một vài lỗi ngoại lệ thường gặp\nBiết được một vài phương pháp đơn giản kiểm thử chương trình.\nBiết được một vài cách gỡ lỗi đơn giản một chương trình.',
        understand: '',
        apply: ''
      }),
      createEmptyUnit('Bài 31. Thực hành viết chương trình đơn giản', {
        know: '',
        understand: '',
        apply: 'Thực hành viết chương trình đơn giản bằng ngôn ngữ Python\nThực hành được các bước gỡ rối chương trình bằng công cụ debug – thiết lập điểm dừng và chạy theo từng lệnh.'
      }),
      createEmptyUnit('Bài 32. Ôn tập lập trình Python', {
        know: '',
        understand: '',
        apply: 'Thực hành ôn tập lập trình Python\nThực hành lập trình giải bài toán có tính liên môn'
      }),
    ],
  },
  {
    topicName: 'Chủ đề 6. Hướng nghiệp với tin học',
    units: [
      createEmptyUnit('Bài 33. Nghề thiết kế đồ họa máy tính', {
        know: 'Biết được khái niệm, kiến thức và kĩ năng cần có của nghề thiết kế đồ họa.\nBiết các ngành học và nhu cầu nhân lực liên quan đến nghề thiết kế đồ họa.',
        understand: '',
        apply: 'Tự tìm kiếm và khai thác được thông tin hướng nghiệp về lĩnh vực thiết kế đồ họa, giao lưu và chia sẻ với bạn bè qua các kênh truyền thông tin số về thông tin nghề nghiệp.'
      }),
      createEmptyUnit('Bài 34. Nghề phát triển phần mềm', {
        know: 'Biết các ngành học ở bậc đại học, cao đẳng liên quan đến phát triển phần mềm và cơ hội nghề nghiệp liên quan đến phát triển phần mềm.',
        understand: 'Hiểu được khái niệm nghề phát triển phần mềm và một số kiến thức, kĩ năng cần có của người làm nghề phát triển phần mềm.',
        apply: ''
      }),
    ],
  },
];

export const grade11Data: Topic[] = [
  {
    topicName: 'Chủ đề 1: Máy tính và xã hội tri thức',
    units: [
      createEmptyUnit('Bài 1. Hệ điều hành', {
        know: '',
        understand: 'Trình bày sơ lược lịch sử phát triển của các hệ điều hành thông dụng cho máy tính cá nhân (PC).\nChỉ ra được một số đặc điểm của hệ điều hành cho thiết bị di động.\nTrình bày được một cách khái quát mối quan hệ giữa phần cứng hệ điều hành và phần mềm ứng dụng cũng như vai trò của mỗi thành phần trong hoạt động chung của cả hệ thống.',
        apply: ''
      }),
      createEmptyUnit('Bài 2. Thực hành sử dụng hệ điều hành', {
        know: '',
        understand: '',
        apply: 'Sử dụng được một số chức năng cơ bản của hệ điều hành cho máy tính cá nhân.\nSử dụng được một vài tiện ích của hệ điều hành nâng cao hiệu quả của máy tính cá nhân.\nSử dụng được một vài tiện ích cơ bản của hệ điều hành trên thiết bị di động.'
      }),
      createEmptyUnit('Bài 3. Phần mềm nguồn mở và phần mềm chạy trên Internet', {
        know: 'Làm quen với phần mềm chạy trên internet.',
        understand: 'Trình bày được một số khái niệm và so sánh phần mềm nguồn mở với phần mềm thương mại; nêu được vai trò của phần mềm nguồn mở và phần mềm thương mại đối với sự phát triển của công nghệ thông tin.',
        apply: ''
      }),
      createEmptyUnit('Bài 4. Bên trong máy tính', {
        know: 'Nhận diện được một số thiết bị bên trong máy tính với chức năng và các thông số đo hiệu năng của chúng.',
        understand: '',
        apply: 'Nhận biết được sơ đồ của các mạch logic AND, OR, NOT và giải thích được vai trò của các mạch logic đó trong thực hiện các tính toán nhị phân.'
      }),
      createEmptyUnit('Bài 5. Kết nối máy tính với các thiết bị số', {
        know: '',
        understand: 'Đọc hiểu và giải thích được một số thông số cơ bản của các thiết bị số thông dụng trong các tài liệu để kết nối chúng với máy tính.',
        apply: 'Biết một số thông số cơ bản của thiết bị vào - ra thông dụng, cách kết nối với máy tính cũng như tùy chỉnh được một vài chức năng cơ bản để nâng cao hiệu quả và đáp ứng nhu cầu sử dụng.'
      }),
    ],
  },
  {
    topicName: 'Chủ đề 2: Tổ chức lưu trữ, tìm kiếm và trao đổi thông tin',
    units: [
      createEmptyUnit('Bài 6. Lưu trữ và chia sẻ tệp tin trên Internet', {
        know: '',
        understand: '',
        apply: 'Sử dụng được một số công cụ trực tuyến như Google drive hay Dropbox để lưu trữ và chia sẻ tệp tin.'
      }),
      createEmptyUnit('Bài 7. Thực hành tìm kiếm thông tin trên Internet', {
        know: 'Xác lập được các lựa chọn theo tiêu chí tìm kiếm để nâng cao hiệu quả tìm kiếm thông tin.',
        understand: '',
        apply: 'Sử dụng được máy tìm kiếm trên PC và thiết bị số thông minh bằng cách gõ từ khóa hoặc bằng tiếng nói.'
      }),
      createEmptyUnit('Bài 8. Thực hành nâng cao sử dụng thư điện tử và mạng xã hội', {
        know: 'Biết đánh dấu và phân loại thư điện tử.',
        understand: '',
        apply: 'Khai thác được một số chức năng nâng cao của mạng xã hội.'
      }),
    ],
  },
  {
    topicName: 'Chủ đề 3: Đạo đức, pháp luật và văn hóa trong môi trường số',
    units: [
      createEmptyUnit('Bài 9. Giao tiếp an toàn trên Internet', {
        know: 'Nêu được một số dạng lừa đảo phổ biến trên không gian số và những biện pháp phòng tránh.\nBiết giao tiếp một cách văn minh phù hợp với các quy tắc và văn hóa ứng xử trong môi trường sống.',
        understand: '',
        apply: ''
      }),
    ],
  },
  {
    topicName: 'Chủ đề 4: Giới thiệu các hệ cơ sở dữ liệu',
    units: [
      createEmptyUnit('Bài 10. Lưu trữ dữ liệu và khai thác thông tin phục vụ quản lí', {
        know: '',
        understand: '',
        apply: 'Biết được sự cần thiết phải lưu trữ dữ liệu và khai thác thông tin từ dữ liệu lưu trữ cho các bài toán quản lý.'
      }),
      createEmptyUnit('Bài 11. Cơ sở dữ liệu', {
        know: '',
        understand: 'Hiểu được khái niệm và các thuộc tính cơ bản của cơ sở dữ liệu.',
        apply: ''
      }),
      createEmptyUnit('Bài 12. Hệ quản trị cơ sở dữ liệu và hệ cơ sở dữ liệu', {
        know: '',
        understand: 'Hiểu được khái niệm hệ quản trị CSDL.\nHiểu được khái niệm hệ CSDL.\nPhân biệt được CSDL tập trung và cơ sở dữ liệu phân tán.',
        apply: ''
      }),
      createEmptyUnit('Bài 13. Cơ sở dữ liệu quan hệ', {
        know: '',
        understand: 'Hiểu được mô hình CSDL quan hệ.\nHiểu được các thuật ngữ và khái niệm liên quan: bản ghi, trường (thuộc tính), khóa, khóa chính, khóa ngoài, liên kết dữ liệu.',
        apply: ''
      }),
      createEmptyUnit('Bài 14. SQL – ngôn ngữ truy vấn có cấu trúc', {
        know: '',
        understand: '',
        apply: 'Hiểu được ở mức nguyên lý: CSDL và các bảng được tạo lập, được thêm mới, cập nhật và truy xuất dữ liệu qua SQL.'
      }),
      createEmptyUnit('Bài 15. Bảo mật và an toàn hệ cơ sở dữ liệu', {
        know: '',
        understand: 'Hiểu được tầm quan trọng và một số biện pháp bảo vệ hệ CSDL.',
        apply: ''
      }),
    ],
  },
  {
    topicName: 'Chủ đề 5: Hướng nghiệp với tin học',
    units: [
      createEmptyUnit('Bài 16. Công việc quản trị cơ sở dữ liệu', {
        know: '',
        understand: '',
        apply: 'Hiểu được các công việc cần thiết cần thực hiện cùng các kiến thức và kĩ năng cần thiết để quản trị CSDL, các ngành học có liên quan và nhu cầu xã hội đối với công việc quản trị CSDL.\nCó thể tìm kiếm, khai thác và trao đổi thông tin hướng nghiệp liên quan đến công việc quản trị CSDL.'
      }),
    ],
  },
  {
    topicName: 'Chủ đề 6: Kĩ thuật lập trình',
    units: [
      createEmptyUnit('Bài 17. Dữ liệu mảng một chiều và hai chiều', {
        know: '',
        understand: '',
        apply: 'Biết cách thiết lập và làm việc với cấu trúc mảng 1 chiều và 2 chiều'
      }),
      createEmptyUnit('Bài 18: Thực hành mảng một chiều và hai chiều', {
        know: '',
        understand: '',
        apply: 'Sử dụng được mảng 1 chiều và 2 chiều trong lập trình.\nSử dụng được kiểu dữ liệu list trong một vài bài toán cụ thể.'
      }),
      createEmptyUnit('Bài 19: Bài toán tìm kiếm', {
        know: 'Biết được ý nghĩa của bài toán tìm kiếm trên thực tế.',
        understand: '',
        apply: 'Biết và thực hiện được chương trình tìm kiếm tuần tự và tìm kiếm nhị phân.'
      }),
      createEmptyUnit('Bài 20: Thực hành bài toán tìm kiếm', {
        know: 'Biết được cách đọc dữ liệu từ tệp dữ liệu trong máy tính.',
        understand: '',
        apply: 'Áp dụng được thuật toán tìm kiếm trong một vài bài toán cụ thể.'
      }),
      createEmptyUnit('Bài 21: Các thuật toán sắp xếp đơn giản', {
        know: '',
        understand: '',
        apply: 'Biết và thực hiện được một số thuật toán sắp xếp đơn giản.'
      }),
      createEmptyUnit('Bài 22: Thực hành bài toán sắp xếp', {
        know: '',
        understand: '',
        apply: 'Áp dụng được thuật toán sắp xếp trong vài bài toán đơn giản.'
      }),
      createEmptyUnit('Bài 23: Kiểm thử và đánh giá chương trình', {
        know: 'Biết được vai trò của kiểm thử làm tăng tốc độ tin cậy của chương trình nhưng chưa chứng minh được tính đúng của chương trình.\nBiết được các tiêu chí đánh giá hiệu quả và tính đúng của chương trình.',
        understand: '',
        apply: ''
      }),
      createEmptyUnit('Bài 24: Đánh giá độ phức tạp thời gian thuật toán', {
        know: 'Nhận biết được phép toán tích cực trong chương trình.',
        understand: 'Biết cách phân tích độ phức tạp thời gian của thuật toán.',
        apply: 'Biết và thực hiện được tính toán độ phức tạp thời gian của một số thuật toán đã biết.'
      }),
      createEmptyUnit('Bài 25: Thực hành xác định độ phức tạp thời gian thuật toán', {
        know: '',
        understand: '',
        apply: 'Thực hành xác định độ phức tập (O- lớn) của hàm thời gian.'
      }),
      createEmptyUnit('Bài 26: Phương pháp làm mịn dần trong thiết kế chương trình', {
        know: '',
        understand: 'Biết và giải thích được phương pháp làm mịn dần trong lập trình.',
        apply: 'Vận dụng được phương pháp làm mịn dần để thiết kế chương trình.'
      }),
      createEmptyUnit('Bài 27: Thực hành thiết kế chương trình theo phương pháp làm mịn dần', {
        know: '',
        understand: '',
        apply: 'Thực hành thiết kế chương trình theo phương pháp làm mịn dần.'
      }),
      createEmptyUnit('Bài 28: Thiết kế chương trình theo mô đun', {
        know: 'Nhận biết được lợi ích của phương pháp thiết kế chương trình theo mô đun.',
        understand: '',
        apply: 'Biết và vận dụng được cách thiết kế chương trình theo mô đun cho một số bài toán cụ thể.'
      }),
      createEmptyUnit('Bài 29: Thực hành thiết kế chương trình theo mô đun', {
        know: '',
        understand: '',
        apply: 'Thực hành thiết kế một số chương trình hoàn chỉnh theo mô đun.'
      }),
      createEmptyUnit('Bài 30: Thiết lập thư viện cho chương trình', {
        know: '',
        understand: 'Trình bày được cấu trúc danh sách liên kết',
        apply: 'Tạo được một thư viện nhỏ của người lập trình.'
      }),
      createEmptyUnit('Bài 31: Thực hành thiết lập thư viện chương trình', {
        know: '',
        understand: '',
        apply: 'Viết được chương trình vận dụng kiến thức tích hợp liên môn để giải quyết vấn đề'
      }),
    ],
  },
];

export const grade12Data: Topic[] = [
  {
    topicName: 'Chủ đề 1. Máy tính và xã hội tri thức',
    units: [
      createEmptyUnit('Bài 1. Làm quen với Trí tuệ nhân tạo', {
        know: '',
        understand: '',
        apply: 'Giải thích được sơ lược về khái niệm Trí tuệ nhân tạo.\nNêu được ví dụ minh hoạ cho một số ứng dụng điển hình của Trí tuệ nhân tạo.'
      }),
      createEmptyUnit('Bài 2. Trí tuệ nhân tạo trong khoa học và đời sống', {
        know: '',
        understand: '',
        apply: 'Chỉ ra được một số lĩnh vực của khoa học công nghệ và đời sống đã và đang phát triển mạnh mẽ dựa trên những thành tựu to lớn của Trí tuệ nhân tạo.\nNêu được ví dụ để thấy một hệ thống Trí tuệ nhân tạo có tri thức, có khả năng suy luận và khả năng học,…\nNêu được cảnh báo về sự phát triển của Trí tuệ nhân tạo trong tương lai.'
      }),
    ],
  },
  {
    topicName: 'Chủ đề 2. Mạng máy tính và Internet',
    units: [
      createEmptyUnit('Bài 3. Một số thiết bị mạng thông dụng', {
        know: 'Nêu được chức năng chính của một số thiết bị mạng thông dụng.\nBiết cách kết nối máy tính, thiết bị di động vào mạng máy tính.',
        understand: '',
        apply: ''
      }),
      createEmptyUnit('Bài 4. Giao thức mạng', {
        know: '',
        understand: 'Hiểu và mô tả sơ lược được vai trò và chức năng của giao thức mạng nói chung và giao thức TCP/IP nói riêng.',
        apply: ''
      }),
      createEmptyUnit('Bài 5. Thực hành chia sẻ tài nguyên trên mạng', {
        know: '',
        understand: '',
        apply: 'Sử dụng được các chức năng mạng của hệ điều hành chia sẻ tài nguyên.'
      }),
    ],
  },
  {
    topicName: 'Chủ đề 3. Đạo đức, pháp luật và văn hoá trong môi trường số',
    units: [
      createEmptyUnit('Bài 6. Giao tiếp và ứng xử trong không gian mạng', {
        know: '',
        understand: 'Phân tích được ưu và nhược điểm về giao tiếp trong không gian mạng qua các ví dụ cụ thể.\nPhân tích được tính nhân văn trong ứng xử ở một số tình huống tham gia không gian mạng.',
        apply: ''
      }),
    ],
  },
  {
    topicName: 'Chủ đề 4. Giải quyết vấn đề với sự trợ giúp của máy tính',
    units: [
      createEmptyUnit('Bài 7. HTML và cấu trúc trang web', {
        know: '',
        understand: 'Hiểu và giải thích được cấu trúc của một trang web dưới dạng HTML.',
        apply: ''
      }),
      createEmptyUnit('Bài 8. Định dạng văn bản', {
        know: '',
        understand: '',
        apply: 'Sử dụng được thẻ HTML để định dạng văn bản, phông chữ.'
      }),
      createEmptyUnit('Bài 9. Tạo danh sách, bảng', {
        know: '',
        understand: '',
        apply: 'Sử dụng thẻ HTML tạo được danh sách, bảng.'
      }),
      createEmptyUnit('Bài 10. Tạo liên kết', {
        know: '',
        understand: '',
        apply: 'Sử dụng thẻ HTML tạo được các loại liên kết.'
      }),
      createEmptyUnit('Bài 11. Chèn tệp tin đa phương tiện và khung nội tuyến vào trang web', {
        know: '',
        understand: '',
        apply: 'Sử dụng thẻ HTML chèn được các tệp tin đa phương tiện vào trang web và điều chỉnh kích thước cho phù hợp.'
      }),
      createEmptyUnit('Bài 12. Tạo biểu mẫu', {
        know: '',
        understand: '',
        apply: 'Sử dụng thẻ HTML tạo được biểu mẫu.'
      }),
      createEmptyUnit('Bài 13. Khái niệm, vai trò của CSS', {
        know: '',
        understand: 'Hiểu được vai trò và ý nghĩa của mẫu định dạng CSS (Cascading Style Sheets) trong việc trình bày trang web.',
        apply: ''
      }),
      createEmptyUnit('Bài 14. Định dạng văn bản bằng CSS', {
        know: '',
        understand: '',
        apply: 'Sử dụng được CSS để định dạng văn bản, phông chữ.'
      }),
      createEmptyUnit('Bài 15. Tạo màu cho chữ và nền', {
        know: '',
        understand: '',
        apply: 'Sử dụng được CSS màu để thiết lập màu cho chữ và nền.'
      }),
      createEmptyUnit('Bài 16. Định dạng khung', {
        know: '',
        understand: '',
        apply: 'Sử dụng được CSS để định dạng khung văn bản, kích thước khung, kiểu đường viền,…\nBiết sử dụng CSS cho các bộ chọn khác nhau (id, class,…).'
      }),
      createEmptyUnit('Bài 17. Các mức ưu tiên của bộ chọn', {
        know: 'Biết cách dùng CSS cho các kiểu bộ chọn khác nhau (id, class, pseudo-class, pseudo-element).',
        understand: '',
        apply: 'Biết cách sử dụng CSS thực hiện các mẫu định dạng theo thứ tự ưu tiên của mình.'
      }),
      createEmptyUnit('Bài 18. Thực hành tổng hợp thiết kế trang web', {
        know: '',
        understand: '',
        apply: 'Tạo được trang web bằng HTML và định dạng bằng CSS.'
      }),
    ],
  },
  {
    topicName: 'Chủ đề 5. Hướng nghiệp với tin học',
    units: [
      createEmptyUnit('Bài 19. Dịch vụ sửa chữa và bảo trì máy tính', {
        know: '',
        understand: 'Trình bày được thông tin hướng nghiệp của nghề sửa chữa và bảo trì máy tính.',
        apply: 'Tự tìm kiếm và khai thác được thông tin hướng nghiệp về một vài ngành nghề khác trong nhóm nghề dịch vụ trong ngành Công nghệ thông tin.'
      }),
      createEmptyUnit('Bài 20. Nhóm nghề quản trị thuộc ngành Công nghệ thông tin', {
        know: '',
        understand: 'Trình bày được thông tin hướng nghiệp của nhóm nghề quản trị trong ngành Công nghệ thông tin.',
        apply: ''
      }),
      createEmptyUnit('Bài 21. Hội thảo hướng nghiệp', {
        know: '',
        understand: '',
        apply: 'Nêu được tên một số ngành nghề và lĩnh vực có sử dụng nhân lực công nghệ thông tin, đồng thời giải thích được vai trò và công việc của chuyên viên công nghệ thông tin trong một số ngành nghề.\nTìm hiểu được thông tin ngành đào tạo của một số cơ sở đào tạo Công nghệ thông tin.\nGiao lưu được với bạn bè qua các kênh truyền thông số để tham khảo và trao đổi ý kiến về những thông tin trên.'
      }),
    ],
  },
  {
    topicName: 'Chủ đề 6. Mạng máy tính và Internet',
    units: [
      createEmptyUnit('Bài 22. Tìm hiểu thiết bị mạng', {
        know: 'Nhận biết được các thiết bị mạng.',
        understand: 'Phân biệt được chức năng, vai trò của server trong mạng, chức năng của các thiết bị mạng phục vụ cho thiết kế mạng.',
        apply: ''
      }),
      createEmptyUnit('Bài 23. Đường truyền mạng và ứng dụng', {
        know: 'Biết được một số đường truyền mạng thông dụng và ứng dụng.',
        understand: '',
        apply: ''
      }),
      createEmptyUnit('Bài 24. Sơ bộ về thiết kế mạng', {
        know: 'Nắm được sơ bộ công việc thiết kế mạng cho một tổ chức nhỏ.',
        understand: '',
        apply: ''
      }),
    ],
  },
  {
    topicName: 'Chủ đề 7. Giải quyết vấn đề với sự trợ giúp của máy tính',
    units: [
      createEmptyUnit('Bài 25. Làm quen với Học máy', {
        know: '',
        understand: 'Giải thích được sơ lược về khái niệm Học máy.',
        apply: 'Nêu được vai trò của Học máy trong những công việc như lọc rác, chuẩn đoán bệnh, phân tích thị trường, nhận dạng tiếng nói và chữ viết, dịch tự động,…'
      }),
      createEmptyUnit('Bài 26. Làm quen với Khoa học dữ liệu', {
        know: 'Nêu được sơ lược về khái niệm, mục tiêu của Khoa học dữ liệu.\nNêu được một số thành tựu của Khoa học dữ liệu và ví dụ minh hoạ.',
        understand: '',
        apply: ''
      }),
      createEmptyUnit('Bài 27. Máy tính và Khoa học dữ liệu', {
        know: '',
        understand: '',
        apply: 'Biết được vai trò của máy tính đối với sự phát triển của Khoa học dữ liệu cùng tính ưu việt trong việc sử dụng máy tính và thuật toán hiệu quả để xử lí dữ liệu có kích thước lớn.'
      }),
      createEmptyUnit('Bài 28. Thực hành trải nghiệm trích rút thông tin và tri thức', {
        know: 'Nêu được trải nghiệm của bản thân trong việc trích rút thông tin và tri thức hữu ích từ dữ liệu đã có.',
        understand: '',
        apply: 'Sử dụng bảng tính điện tử để thực hành một số bước xử lí và phân tích dữ liệu đơn giản.'
      }),
      createEmptyUnit('Bài 29. Mô phỏng trong giải quyết vấn đề', {
        know: 'Làm quen với khái niệm và những lợi ích của mô phỏng.',
        understand: '',
        apply: 'Giới thiệu một số lĩnh vực trong đời sống có sử dụng kĩ thuật mô phỏng cũng như một số vấn đề thực tế có thể cần dùng kĩ thuật mô phỏng để giải quyết vấn đề.'
      }),
      createEmptyUnit('Bài 30. Ứng dụng mô phỏng trong giáo dục', {
        know: '',
        understand: '',
        apply: 'Giới thiệu một số lĩnh vực trong giáo dục có sử dụng kĩ thuật mô phỏng cũng như một số vấn đề thực tế có thể cần dùng kĩ thuật mô phỏng để giải quyết vấn đề.'
      }),
    ],
  },
];


export const allGradesData: Record<string, Topic[]> = {
    '10': grade10Data,
    '11': grade11Data,
    '12': grade12Data,
};
