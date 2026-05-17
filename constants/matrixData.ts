import { Topic, CellData, KnowledgeUnit } from '../types';

const emptyCell: CellData = { questions: 0, score: 0 };

const createEmptyUnit = (name: string, requirements?: KnowledgeUnit['requirements']): KnowledgeUnit => {
    return {
        name,
        requirements,
        levels: {
            // FIX: Corrected typo from emptycell to emptyCell.
            mc: { know: { ...emptyCell }, understand: { ...emptyCell }, apply: { ...emptyCell } },
            // FIX: Corrected typo from emptycell to emptyCell.
            tf: { know: { ...emptyCell }, understand: { ...emptyCell }, apply: { ...emptyCell } },
            // FIX: Corrected typo from emptycell to emptyCell.
            sa: { know: { ...emptyCell }, understand: { ...emptyCell }, apply: { ...emptyCell } },
            // FIX: Corrected typo from emptycell to emptyCell.
            essay: { know: { ...emptyCell }, understand: { ...emptyCell }, apply: { ...emptyCell } },
        },
    };
};

const grade10Data: Topic[] = [
  {
    topicName: 'Chủ đề 1: Máy tính và xã hội tri thức',
    units: [
      createEmptyUnit('Bài 1: Thông tin và xử lí thông tin', {
        know: 'Biết được thông tin, dữ liệu là gì.\nBiết đc xử lý thông tin là gì.',
        understand: 'Phân biệt được thông tin và dữ liệu.',
        apply: ''
      }),
      createEmptyUnit('Bài 2: Vai trò của thiết bị thông minh và tin học đối với xã hội', {
        know: 'Giới thiệu được các thành tựu nổi bật ở các mốc thời gian để minh họa sự phát triển của tin học.',
        understand: 'Nêu được sự ưu việt của việc lưu trữ, xử lý truyền thông tin bằng thiết bị số.',
        apply: 'Chuyển đổi được giữa các đơn vị lưu trữ dữ liệu.'
      }),
      createEmptyUnit('Bài 3: Một số kiểu dữ liệu và dữ liệu văn bản', {
        know: 'Biết được các thao tác sử dụng máy tính đúng cách.',
        understand: '',
        apply: 'Sử dụng được các chức năng cơ bản của điện thoại thông minh.'
      }),
      createEmptyUnit('Bài 4: Hệ nhị phân và dữ liệu số nguyên', {
        know: 'Nhận biết được một vài thiết bị số thông dụng khác ngoài máy tính.\nNêu được đặc trưng của Cách mạng công nghệ 4.0.',
        understand: 'Trình bày được những đóng góp cơ bản của tin học đối với xã hội, nêu được ví dụ minh họa.\nGiải thích được các thiết bị đó cũng là những hệ thống xử lý thông tin.\nGiải thích được vai trò của những thiết bị thông minh đối với sự phát triển của xã hội và cuộc cách mạng công nghiệp lần thứ 4.',
        apply: ''
      }),
      createEmptyUnit('Bài 5: Dữ liệu logic'),
      createEmptyUnit('Bài 6: Dữ liệu âm thanh và hình ảnh'),
      createEmptyUnit('Bài 7: Thực hành sử dụng thiết bị số thông dụng'),
    ],
  },
  {
    topicName: 'Chủ đề 2: Mạng máy tính và Internet',
    units: [
      createEmptyUnit('Bài 8: Mạng máy tính trong cuộc sống hiện đại', {
        know: 'Nêu được những nguy cơ tác hại mà Internet có thể gây ra.\nTrình bày được sơ lược về phần mềm độc hại.',
        understand: 'Trình bày được những thay đổi về chất lượng cuộc sống, phương thức học tập và làm việc mà mạng máy tính đem lại.\nTrình bày được cách đề phòng những tác hại đó.',
        apply: 'Sử dụng được một số công cụ để ngăn ngừa và diệt phần mềm độc hại.'
      }),
      createEmptyUnit('Bài 9: An toàn trong không gian mạng', {
        know: 'Nêu được một số dịch vụ cụ thể mà điện toán đám mây cung cấp cho người dùng.\nNêu được khái niệm Internet vạn vật.',
        understand: 'So sánh được mạng Lan và Internet.\nNêu được ví dụ cụ thể về thay đổi trong cuộc sống mà IoT đem lại.',
        apply: 'Phát biểu được ý kiến cá nhân về lợi ích của IoT.'
      }),
      createEmptyUnit('Bài 10: Thực hành khai thác tài nguyên trên Internet', {
        know: 'Khai thác được một số nguồn học mở trên Internet.',
        understand: 'Hiểu rõ hơn dịch vụ điện toán đám mây thông qua việc sử dụng một số dịch vụ đơn giản.',
        apply: 'Sử dụng được một số chức năng xử lý thông tin trên máy tính cá nhân và thiết bị số.\nThực hiện được một số cách đề phòng tác hại từ Internet.\nThực hiện được một vài cách thông dụng để tự bảo vệ dữ liệu cá nhân.\nSử dụng được một số công cụ thông dụng để ngăn ngừa và diệt phần mềm độc hại.'
      }),
    ],
  },
  {
    topicName: 'Chủ đề 3: Đạo đức, pháp luật và văn hoá trong môi trường số',
    units: [
      createEmptyUnit('Bài 11: Ứng dụng trên môi trường số. Nghĩa vụ tôn trọng bản quyền', {
        know: 'Nêu được một số vấn đề nảy sinh về pháp luật, đạo đức, văn hóa khi giao tiếp qua mạng trở nên phổ biến.',
        understand: 'Nêu được ví dụ về sự vi phạm bản quyền thông tin và sản phẩm số. Qua ví dụ giải thích được sự vi phạm đã diễn ra như thế nào và có thể dẫn tới hậu quả gì.\nGiải thích được một số nội dung cơ bản của Luật Công nghệ thông tin, Nghị định, Luật An ninh mạng.\nGiải thích được một số khía cạnh pháp lí của vấn đề bản quyền, của việc sở hữu, sử dụng và trao đổi thông tin trong môi trường số. Nêu được ví dụ minh hoạ.',
        apply: 'Nghĩa vụ tuân thủ pháp lí trong môi trường số.'
      }),
    ],
  },
  {
    topicName: 'Chủ đề 4: Ứng dụng tin học',
    units: [
        createEmptyUnit('Bài 12: Phần mềm thiết kế đồ hoạ'),
        createEmptyUnit('Bài 13: Bổ sung các đối tượng đồ hoạ'),
        createEmptyUnit('Bài 14: Làm việc với đối tượng đường và văn bản'),
        createEmptyUnit('Bài 15: Hoàn thiện hình ảnh đồ hoạ'),
    ]
  },
  {
    topicName: 'Chủ đề 5: Giải quyết vấn đề với sự trợ giúp của máy tính',
    units: [
        createEmptyUnit('Bài 16: Ngôn ngữ lập trình bậc cao và python', {
            know: 'Giới thiệu được sơ lược về Python – một ngôn ngữ lập trình bậc cao thông dụng.',
            understand: 'Giải thích được vì sao chúng ta cần lập trình và cần có ngôn ngữ lập trình bậc cao.',
            apply: 'Bắt đầu chạy được một vài chương trình tính toán đơn giản trong môi trường Python.'
        }),
        createEmptyUnit('Bài 17: Biến và lệnh gán', {
            know: 'Nêu được vai trò của biến và phép gán.',
            understand: '',
            apply: 'Đặt tên được cho biến, sử dụng được phép gán và cách đưa ra giá trị của biến trong Python.'
        }),
        createEmptyUnit('Bài 18: Các lệnh vào ra đơn giản', {
            know: 'Biết được Python dùng màu sắc để hỗ trợ người dùng.',
            understand: 'Bước đầu nhận thấy được cách báo lỗi của Python.',
            apply: 'Làm quen được với cửa sổ Code trong Python để soạn thảo, lưu và thực hiện chương trình.\nViết và thực hiện được một vài chương trình Python đơn giản có sử dụng biểu thức số học.\nViết được câu lệnh nhập dữ liệu là một dòng chữ.'
        }),
        createEmptyUnit('Bài 19: Câu lệnh điều kiện If', {
            know: 'Nêu được ví dụ về hằng trong chương trình.',
            understand: '',
            apply: 'Viết được câu lệnh đơn giản để nhập dữ liệu kiểu số nguyên, số thực trong Python.\nViết được câu lệnh đưa ra kết quả trong Python.'
        }),
        createEmptyUnit('Bài 20: Câu lệnh lặp For', {
            know: 'Nhận biết được chú thích trong một chương trình Python.',
            understand: '',
            apply: 'Viết và thực hiện được một vài chương trình Python đơn giản với dữ liệu nhập vào từ bàn phím.\nSử dụng được một vài hàm toán học do Python cung cấp.'
        }),
        createEmptyUnit('Bài 21: Câu lệnh lặp while', {
            know: 'Biết được các phép so sánh và các phép tính logic tạo thành biểu thức logic thể hiện điều kiện rẽ nhánh trong chương trình.',
            understand: '',
            apply: 'Viết được câu lệnh rẽ nhánh trong python.'
        }),
        createEmptyUnit('Bài 22: Kiểu dữ liệu danh sách', {
            know: '',
            understand: '',
            apply: 'Viết được chương trình đơn giản có sử dụng câu lệnh rẽ nhánh.'
        }),
        createEmptyUnit('Bài 23: Một số lệnh làm việc với dữ liệu danh sách', {
            know: 'Biết được có hai loại cấu trúc lặp để mô tả thuật toán: lặp với số lần biết trước và lặp với số lần không biết trước.',
            understand: '',
            apply: 'Viết được câu lệnh dạng For và dạng while trong Python.'
        }),
        createEmptyUnit('Bài 24: Xâu kí tự', {
            know: '',
            understand: '',
            apply: 'Viết được chương trình đơn giản có sử dụng câu lệnh lặp.\nViết được chương trình đơn giản có sử dụng câu lệnh rẽ nhánh kết hợp với câu lệnh lặp.'
        }),
        createEmptyUnit('Bài 25: Một số lệnh làm việc với xâu kí tự', {
            know: '',
            understand: '',
            apply: 'Xây dựng và sử dụng được chương trình con trong Python.\nSử dụng được chương trình con xây dựng sẵn của hệ thống.'
        }),
        createEmptyUnit('Bài 26: Hàm trong Python', {
            know: 'Tìm hiểu và sử dụng được hàm time có trong thư viện.',
            understand: '',
            apply: 'Chạy và kiểm thử được chương trình.\nRèn luyện kỹ năng viết chương trình có khai báo và gọi hàm.'
        }),
        createEmptyUnit('Bài 27: Tham số của hàm', {
            know: 'Nhận biết được kiểu dữ liệu xâu.',
            understand: '',
            apply: 'Viết được câu lệnh Python trích xâu con từ xâu cho trước.\nSử dụng được một số phép xử lý xâu thường dùng trong Python.'
        }),
        createEmptyUnit('Bài 28: Phạm vi của biến', {
            know: '',
            understand: '',
            apply: 'Tìm và xóa được kí tự trong xâu.\nTách được xâu con, thay thế được xâu con.\nĐếm được số lần xuất hiện kí tự cho trước trong xâu.'
        }),
        createEmptyUnit('Bài 29: Nhận biết lỗi chương trình', {
            know: 'Nhận biết được sơ lược cấu trúc của kiểu dữ liệu mảng trong các ngôn ngữ lập trình bậc cao.',
            understand: 'Mô tả được kiểu danh sách trong Python có cấu trúc giống như kiểu mảng.',
            apply: 'Viết được câu lệnh trong Python để khởi tạo và truy cập tới các phần tử của danh sách.\nSử dụng được một số hàm xử lí danh sách thường dùng.'
        }),
        createEmptyUnit('Bài 30: Kiểm thử và gỡ lỗi chương trình', {
            know: '',
            understand: 'Làm quen và khai thác được một số hàm xử lí danh sách.',
            apply: 'Viết được chương trình đơn giản sử dụng kiểu dữ liệu danh sách.'
        }),
        createEmptyUnit('Bài 31: Thực hành viết chương trình đơn giản', {
            know: 'Biết và khắc phục được một số lỗi thường gặp khi viết chương trình.',
            understand: '',
            apply: 'Bước đầu thực hiện được một số truy vết đơn giản để tìm và gỡ lỗi cho chương trình Python.'
        }),
        createEmptyUnit('Bài 32: Ôn tập lập trình Python', {
            know: 'Mô tả được thuật toán bằng liệt kê các bước hoặc bằng sơ đồ khối.',
            understand: '',
            apply: 'Viết và thực hiện được chương trình máy tính giải bài toán đơn giản.'
        }),
    ]
  },
  {
    topicName: 'Chủ đề 6: Hướng nghiệp với Tin học',
    units: [
        createEmptyUnit('Bài 33: Nghề thiết kế đồ hoạ máy tính', {
            know: 'Sơ lược về các công việc chính.\nYêu cầu chính về kiến thức và kĩ năng.',
            understand: 'Các ngành học có liên quan ở các cấp học tiếp theo.\nNhu cầu nhân lực hiện tại và tương lai.',
            apply: ''
        }),
        createEmptyUnit('Bài 34: Nghề phát triển phần mềm', {
            know: 'Tìm kiếm và khai thác được thông tin khái quát về nghề thiết kế và lập trình web, thiết kế và lập trình trò chơi, phát triển ứng dụng trên thiết bị di động và các ngành nghề khác.',
            understand: 'Trình bày, giới thiệu về một vài nghề trong nhóm thiết kế và lập trình.',
            apply: ''
        }),
    ]
  },
];

const grade11Data: Topic[] = [
    {
        topicName: "Chủ đề 1: Máy tính và xã hội tri thức",
        units: [
            createEmptyUnit("Bài 1: Hệ điều hành", {
                know: 'Trình bày được một cách khái quát mối quan hệ giữa phần cứng, hệ điều hành và phần mềm ứng dụng. Trình bày được vai trò riêng của mỗi thành phần trong hoạt động chung của cả hệ thống.\nTrình bày được sơ lược lịch sử phát triển, vai trò và chức năng cơ bản của hai hệ điều hành thông dụng cho PC: Hệ điều hành phần mềm thương mại và hệ điều hành phần mềm nguồn mở.',
                understand: '',
                apply: ''
            }),
            createEmptyUnit("Bài 2: Thực hành sử dụng hệ điều hành", {
                know: 'Trình bày được một cách khái quát mối quan hệ giữa phần cứng, hệ điều hành và phần mềm ứng dụng.\nTrình bày được vài nét chính về một hệ điều hành thông dụng cho thiết bị di động và sử dụng được một số tiện ích cơ bản của hệ điều hành đó.',
                understand: '',
                apply: 'Sử dụng được một số tiện ích có sẵn của hệ điều hành để nâng cao hiệu suất sử dụng máy tính.\nKết nối được các bộ phận thân máy, bàn phím, chuột, màn hình của máy tính với nhau.\nKết nối được PC với các thiết bị số thông dụng như máy in, điện thoại di động, máy ảnh số....\nTùy chỉnh được một vài chức năng cơ bản của máy tính và các thiết bị vào – ra thông dụng để phù hợp với nhu cầu sử dụng và đạt hiệu quả tốt hơn.'
            }),
            createEmptyUnit("Bài 3: Phần mềm nguồn mở và phần mềm chạy trên Internet", {
                know: 'Nêu được vai trò của phần mềm mã nguồn mở và phần mềm thương mại đối với sự phát triển của ICT.\nNêu được tên một số phần mềm soạn thảo văn bản, phần mềm bảng tính và phần mềm trình chiếu nguồn mở, chẳng hạn Writer, Calc và Impress trong bộ OpenOffice.',
                understand: 'Trình bày được một số khái niệm có liên quan tới phần mềm nguồn mở: bản quyền phần mềm, giấy phép công cộng, phần mềm miễn phí. So sánh được phần mềm nguồn mở với phần mềm thương mại (nguồn đóng).',
                apply: 'Biết cách khai thác các mặt mạnh của phần mềm khai thác trực tuyến, sử dụng các phần mềm này trong học tập và công việc.'
            }),
            createEmptyUnit("Bài 4: Bên trong máy tính", {
                know: 'Nhận diện được hình dạng, mô tả được chức năng của các bộ phận chính bên trong thân máy tính như CPU, RAM và các thiết bị lưu trữ. Nêu được tên và giải thích được đơn vị đo hiệu năng của chúng như GHz, GB,...',
                understand: 'Nhận biết được sơ đồ của các mạch logic AND, OR, NOT, giải thích được vai trò của các mạch logic đó trong thực hiện các tính toán nhị phân.',
                apply: 'Tuỳ chỉnh được một vài chức năng cơ bản của máy tính và các thiết bị vào – ra thông dụng để phù hợp với nhu cầu sử dụng và đạt hiệu quả tốt hơn.'
            }),
            createEmptyUnit("Bài 5: Kết nối máy tính với các thiết bị số", {
                know: '',
                understand: 'Đọc hiểu và giải thích được một số thông số cơ bản như: kích thước màn hình, CPU, RAM, dung lượng lưu trữ, độ phân giải camera,... của các thiết bị số thông dụng.',
                apply: 'Đọc hiểu được một số điểm chính trong tài liệu hướng dẫn về thiết bị số thông dụng. Thực hiện được một số những chỉ dẫn trong tài liệu đó.\nBiết được cách kết nối các bộ phận thân máy, bàn phím, chuột, màn hình của máy tín với nhau.'
            }),
        ]
    },
    {
        topicName: "Chủ đề 2: Tổ chức lưu trữ, tìm kiếm và trao đổi thông tin",
        units: [
            createEmptyUnit("Bài 6: Lưu trữ và chia sẻ tệp tin trên internet", {
                know: 'Biết được ưu, nhược điểm cơ bản của việc lưu trữ trực tuyến.',
                understand: '',
                apply: 'Sử dụng được một số công cụ trực tuyến như: Google drive, OneDrive, Dropbox... để lưu trữ và chia sẽ tập tin.'
            }),
            createEmptyUnit("Bài 7: Thực hành tìm kiếm thông tin trên Internet", {
                know: '',
                understand: '',
                apply: 'Xác định được các lưu chọn theo tiêu chí tìm kiếm để nâng cao hiệu quả tìm kiếm thông tin.\nThực hành tìm kiếm thông tin bằng cách nhập từ khóa hoặc giọng nói với Google.'
            }),
            createEmptyUnit("Bài 8: Thực hành nâng cao sử dụng thư điện tử và mạng xã hội", {
                know: '',
                understand: '',
                apply: 'Sử dụng một số chức năng nâng cao và quyền riêng tư trên mạng xã hội.\nThực hành các chức năng nâng cao trên mạng xã hội Facebook.'
            }),
        ]
    },
    {
        topicName: "Chủ đề 3: Đạo đức, pháp luật và văn hóa trong môi trường số",
        units: [
            createEmptyUnit("Bài 9: Giao tiếp an toàn trên internet", {
                know: 'Nêu được một số dạng lừa đảo phổ biến trên mạng và những biện pháp phòng tránh.',
                understand: '',
                apply: 'Giao tiếp được trên mạng qua email, chat, mạng xã hội,... và trong môi trường số một cách văn minh, phù hợp với các quy tắc và văn hoá ứng xử.'
            }),
        ]
    },
    {
        topicName: "Chủ đề 4: Giới thiệu các hệ cơ sở dữ liệu",
        units: [
            createEmptyUnit("Bài 10: Lưu trữ dữ liệu và khai thác thông tin phục vụ quản lí", {
                know: 'Nhận biết được nhu cầu lưu trữ và khai thác thông tin cho bài toán quản lý.',
                understand: 'Nêu được những khái niệm cơ bản của hệ Cơ sở dữ liệu. Giải thích được các khái niệm đó qua ví dụ minh họa.',
                apply: ''
            }),
            createEmptyUnit("Bài 11: Cơ sở dữ liệu", {
                know: 'Biết được các phần mềm quản trị CSDL có cơ chế kiểm soát các cập nhật dữ liệu để đảm bảo rằng buộc khóa.',
                understand: 'Diễn đạt được khái niệm quan hệ (bảng) và khóa của một quan hệ. Giải thích được các khái niệm đó qua ví dụ minh họa.\nGiải thích được ràng buộc khóa là gì.',
                apply: ''
            }),
            createEmptyUnit("Bài 12: Hệ quản trị cơ sở dữ liệu và hệ cơ sở dữ liệu", {
                know: 'Biết được các phần mềm quản trị CSDL có cơ chế kiểm soát các cập nhật dữ liệu để đảm bảo ràng buộc khóa ngoài.',
                understand: 'Diễn đạt được khái niệm khóa ngoài của một bảng và mối liên kết giữa các bảng. Giải thích được các khái niệm đó qua ví dụ minh họa.\nGiải thích ràng buộc khóa ngoài là gì.',
                apply: ''
            }),
            createEmptyUnit("Bài 13: Cơ sở dữ liệu quan hệ", {
                know: '',
                understand: 'Diễn đạt được khái niệm biểu mẫu trong các CSDL và ứng dụng CSDL.\nGiải thích được những ưu điểm khi người dùng xem và cập nhật dữ liệu cho CSDL thông qua biểu mẫu.',
                apply: ''
            }),
            createEmptyUnit("Bài 14: SQL - Ngôn ngữ truy vấn có cấu trúc", {
                know: '',
                understand: 'Diễn đạt được khái niệm truy vẫn CSDL.\nGiải thích được cấu trúc cơ bản SELECT...FROM...WHERE... của câu lệnh SQL.',
                apply: 'Nêu được một vài ví dụ minh họa việc dùng truy vẫn để tổng hợp, tìm kiếm dữ liệu trên một bảng.'
            }),
            createEmptyUnit("Bài 15: Bảo mật và an toàn hệ cơ sở dữ liệu", {
                know: 'Nêu được tầm quan trọng của an toàn và bảo mật hệ CSDL.\nNên được một số biện pháp bảo vệ sự an toàn và bảo mật hệ CSDL.',
                understand: '',
                apply: ''
            }),
        ]
    },
    {
        topicName: "Chủ đề 5: Hướng nghiệp với tin học",
        units: [
            createEmptyUnit("Bài 16: Công việc quản trị cơ sở dữ liệu", {
                know: 'Biết được một số thông tin cơ bản về nghề quản trị CSDL: các công việc chính; yêu cầi về kiến thức, kĩ nàng; các ngành học có liên quan ở các bậc học tiếp theo; nhu cầi nhân lực hiện tại và tương lai.',
                understand: '',
                apply: 'Tự tim kiếm và khai thác được thông tin hướng nghiệp (qua các chương trình đào tạo, thông báo tuyền dụng nhân lực,...) về một vài ngành nghê liên quan khác trong lĩnh vực tin học.\nGiao lưu được với bạn bè qua các kênh truyền thông số để tham khảo và trao đồi ý kiến về những thông tin trên.'
            }),
        ]
    },
    {
        topicName: "Tin học 11 Định hướng Khoa học máy tính - Chủ đề 6: Kĩ thuật lập trình",
        units: [
            createEmptyUnit("Bài 17: Dữ liệu mảng một chiều và hai chiều"),
            createEmptyUnit("Bài 18: Thực hành dữ liệu mảng một chiều và hai chiều"),
            createEmptyUnit("Bài 19: Bài toán tìm kiếm"),
            createEmptyUnit("Bài 20: Thực hành bài toán tìm kiếm"),
            createEmptyUnit("Bài 21: Các thuật toán sắp xếp đơn giản"),
            createEmptyUnit("Bài 22: Thực hành bài toán sắp xếp"),
            createEmptyUnit("Bài 23: Kiểm thử và đánh giá chương trình"),
            createEmptyUnit("Bài 24: Đánh giá độ phức tạp thời gian thuật toán"),
            createEmptyUnit("Bài 25: Thực hành xác định độ phức tạp thời gian thuật toán"),
            createEmptyUnit("Bài 26: Phương pháp làm mịn dần trong thiết kế chương trình"),
            createEmptyUnit("Bài 27: Thực hành thiết kế chương trình theo phương pháp làm mịn dần"),
            createEmptyUnit("Bài 28: Thiết kế chương trình theo mô đun"),
            createEmptyUnit("Bài 29: Thực hành thiết kế chương trình theo mô đun"),
            createEmptyUnit("Bài 30: Thiết lập thư viện cho chương trình"),
            createEmptyUnit("Bài 31: Thực hành thiết lập thư viện chương trình"),
        ]
    }
];

const grade12Data: Topic[] = [
    {
        topicName: "Chủ đề 1: Máy tính và xã hội tri thức",
        units: [
            createEmptyUnit("Bài 1: Làm quen với Trí tuệ nhân tạo", {
                know: 'Biết được một số lĩnh vực nghiên cứu của AI.',
                understand: 'Giải thích được sơ lược về KN trí tuệ nhân tạo.\nNêu được ví dụ để thấy một hệ thống AI có tri thức, có khả năng suy luận và khả năng học.',
                apply: ''
            }),
            createEmptyUnit("Bài 2: Trí tuệ nhân tạo trong khoa học và đời sống", {
                know: '',
                understand: '',
                apply: 'Kết nối được máy tính với ti vi thông minh qua kết nối không dây.\nThực hiện truyền các tệp âm thanh, hình ảnh và video giữa máy tính và ti vi thông minh phù hợp với nhu cầu sử dụng và đạt hiệu quả tốt.'
            }),
        ]
    },
    {
        topicName: "Chủ đề 2: Mạng máy tính và internet",
        units: [
            createEmptyUnit("Bài 3: Một số thiết bị mạng thông dụng", {
                know: 'Nêu được chức năng chính của một số thiết bị mạng thông dụng: Access point, Switch.',
                understand: '',
                apply: ''
            }),
            createEmptyUnit("Bài 4: Giao thức mạng", {
                know: 'Mô tả sơ lược được vai trò và chức năng của giao thức mạng nói chung và giao thức TCP/IP nói riêng.',
                understand: '',
                apply: ''
            }),
            createEmptyUnit("Bài 5: Thực hành chia sẻ tài nguyên trên mạng", {
                know: '',
                understand: '',
                apply: 'Kết nối được máy tính với các thiết bị: Access Point, Switch.\nKết nối được các thiết bị di động vào mạng máy tính.\nSử dụng được các chức năng mạng của hệ điều hành để chia sẻ tài nguyên.'
            }),
        ]
    },
    {
        topicName: "Chủ đề 3: Đạo đức, pháp luật và văn hóa trong môi trường số",
        units: [
            createEmptyUnit("Bài 6: Giao tiếp và ứng xử trong không gian mạng", {
                know: '',
                understand: 'Phân tích được ưu và nhược điểm về giao tiếp trong thế giới ảo qua các ví dụ cụ thể.\nPhân tích được tính nhân văn trong ứng xử ở một số tình huống tham gia thế giới ảo.',
                apply: ''
            }),
        ]
    },
    {
        topicName: "Chủ đề 4: Giải quyết vấn đề với sự trợ giúp của máy tính",
        units: [
             createEmptyUnit("Bài 7: HTML và cấu trúc trang web", {
                know: 'Chỉ ra được một số chức năng cơ bản của phần mềm tạo website.\nNhận biết được các thành phần của giao diện phần mềm tạo website Mobirise.',
                understand: '',
                apply: ''
            }),
            createEmptyUnit("Bài 8: Định dạng văn bản", {
                know: 'Nhận diện được cấu trúc cơ bản của một website.',
                understand: '',
                apply: 'Bước đầu sử dụng được một số chức năng chính của phần mềm tạo website.'
            }),
            createEmptyUnit("Bài 9: Tạo danh sách, bảng", {
                know: 'Nêu được ý nghĩa và cách sử dụng thanh điều hướng trong website.',
                understand: '',
                apply: 'Tạo được thanh điều hướng cho trang web.'
            }),
            createEmptyUnit("Bài 10: Tạo liên kết", {
                know: '',
                understand: '',
                apply: 'Tạo được nội dung văn bản cho trang web: nội dung viết bài, chân trang.'
            }),
            createEmptyUnit("Bài 11: Chèn tệp tin đa phương tiện và khung nội tuyến vào trang web", {
                know: '',
                understand: '',
                apply: 'Tạo được các nội dung dạng hình ảnh trên trang web: ảnh đại diện, video, thư viện ảnh dưới dạng thanh trượt và bộ sưu tập.'
            }),
            createEmptyUnit("Bài 12: Tạo biểu mẫu", {
                know: '',
                understand: '',
                apply: 'Tạo được biểu mẫu cho trang web.\nXuất bản được website dưới dạng các tệp tin HTML, tải website lên trên Internet.'
            }),
            createEmptyUnit("Bài 13: Khái niệm, vai trò của CSS"),
            createEmptyUnit("Bài 14: Định dạng văn bản bằng CSS"),
            createEmptyUnit("Bài 15: Tạo màu cho chữ và nền"),
            createEmptyUnit("Bài 16: Định dạng khung"),
            createEmptyUnit("Bài 17: Các mức ưu tiên của bộ chọn"),
            createEmptyUnit("Bài 18: Thực hành tổng hợp thiết kế trang web")
        ]
    },
    {
        topicName: "Chủ đề 5: Hướng nghiệp với tin học",
        units: [
            createEmptyUnit("Bài 19: Dịch vụ sửa chữa và bảo trì máy tính", {
                know: '',
                understand: 'Trình bày được thông tin hướng nghiệp nhóm nghề dịch vụ và quản trị: sửa chữa và bảo trì máy tính, quản trị mạng, quản trị và bảo trì hệ thống, bảo mật hệ thống thông tin.',
                apply: 'Tự tìm kiếm và khai thác được thông tin hướng nghiệp về một số nghề trong nhóm nghề dịch vụ và quản trị ngành Công nghệ thông tin.'
            }),
            createEmptyUnit("Bài 20: Nhóm nghề quản trị thuộc ngành Công nghệ thông tin", {
                know: 'Nêu được tên một số nghề trong ngành Công nghệ phần mềm hoặc trong chuyển đổi số.\nNêu được tên một số nghề ứng dụng công nghệ thông tin trong ngành Truyền thông đa phương tiện hoặc các lĩnh vực khác.',
                understand: 'Giải thích được vai trò và công việc của những nghề này.',
                apply: ''
            }),
            createEmptyUnit("Bài 21: Hội thảo hướng nghiệp", {
                know: '',
                understand: '',
                apply: 'Tìm hiểu và trình bày được thông tin tuyển sinh và hướng nghiệp một số ngành đào tạo thuộc lĩnh vực đào tạo Máy tính và Công nghệ thông tin.\nTìm hiểu và trình bày được vai trò và công việc của chuyên viên công nghệ thông tin trong một số ngành nghề có nhiều ứng dụng CNTT.\nGiao lưu được với bạn bè qua các kênh truyền thông số để tham khảo và trao đổi ý kiến về những thông tin trên.'
            }),
        ]
    },
    {
        topicName: "Tin học 12 Định hướng Khoa học máy tính - Chủ đề 6: Mạng máy tính và internet",
        units: [
            createEmptyUnit("Bài 22: Tìm hiểu thiết bị mạng"),
            createEmptyUnit("Bài 23: Đường truyền mạng và ứng dụng"),
            createEmptyUnit("Bài 24: Sơ bộ về thiết kế mạng")
        ]
    },
    {
        topicName: "Chủ đề 7: Giải quyết vấn đề với sự trợ giúp của máy tính",
        units: [
            createEmptyUnit("Bài 25: Làm quen với Học máy"),
            createEmptyUnit("Bài 26: Làm quen với Khoa học dữ liệu"),
            createEmptyUnit("Bài 27: Máy tính và Khoa học dữ liệu"),
            createEmptyUnit("Bài 28: Thực hành trải nghiệm trích rút thông tin và tri thức"),
            createEmptyUnit("Bài 29: Mô phỏng trong giải quyết vấn đề"),
            createEmptyUnit("Bài 30: Ứng dụng mô phỏng trong giáo dục")
        ]
    }
];


export const allGradesData: { [key: string]: Topic[] } = {
    '10': grade10Data,
    '11': grade11Data,
    '12': grade12Data,
};