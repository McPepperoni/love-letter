export interface LoveLetter {
    id: string;
    date: string;
    timestamp: number;
    title: string;
    content: string;
    mood?: string;
}

export const loveLetters: LoveLetter[] = [
    {
        id: "1",
        date: "2025-09-15",
        // Unix timestamp (milliseconds) representing the same date as the 'date' field, used for easier sorting and comparison
        timestamp: 1757808000000,
        title: "Lá thư đầu tiên",
        content: `
Gửi đạu phọng 🥜 của tui,

Lần đầu tiên tui viết thư tình cho nên là chắc dở ẹc à, cục dàng có chê cũng đừng nói tui biết nha. Mất hơn 3 năm tui mới viết được cho em cái này chắc em buồn thiu. Nếu mà được quen em lại từ đầu chắc tui phải viết cho em mỗi tuần em mới chịu quen tui.

Mấy nay cục dàng có ăn đủ hong? Chắc là không rồi, bà có bao giờ ăn đâu lúc nào cũng nhịn còn thêm tui lười chả bao giờ nấu cho cục dàng được một bữa đàng hoàng. Tui thì càng ngày càng mập em thì ngày càng tong teo.

Tui xin lỗi bà nhiều tui làm bà buồn suốt ngày à, lại còn nói trước quên sau, nhiều lúc tui chả biết tui bị gì nữa. Mấy nay tui ngồi nhà buồn thiu à chả bao giờ tui có tiền để tui mua mấy cái vớ vẩn cho bà cái gì cũng xin bà xong bà biết mất tiêu rồi còn đâu. Xin xong là bà kêu thôi hong mua đâu tốn tiền cái lại thôi. Suốt ngày ngồi trên máy làm không có thời gian chơi với em, không có thời gian nói chuyện với em. Từ hồi chuyển qua nhà mới cách bà tận 2 bức tường, thà như nhà nhỏ tui vừa làm vừa nói chuyện được với bà. Mấy nay tui nghĩ tui ráng làm sao mà có một cái gì đó 2 đứa mình làm chung được để tới lúc nào đó tui hong cần làm việc ban ngày nữa có cái gì đó to to 2 đứa mình làm chủ hoặc ít nhất là bà thoải mái thích làm gì thì làm không phải lo nữa thích gì mua đó muốn đi đâu là lên lịch đi thôi.

Mấy nay tui toàn nghĩ tới tiền thôi à, làm gì cũng thiếu làm gì cũng không đủ thấy đồ em thích mà cũng không mua được. Nên tui mới ráng làm cái này với thằng Huy, cái này tui thấy nó có đầu ra có thể là chưa nhiều đâu, nhưng mà ít nhất sẽ có đầu ra, mong nó đủ làm cái bàn đạp để tui đi tiếp. Chứ tui nghĩ cứ làm công ăn lương như sếp Hà thì tới từng đó tuổi cũng tiếp tục làm công ăn lương à. Tui mong là cục dàng thông cảm cho tui để tui ráng bao giờ tui đủ sức để bà sống thoải mái. Chắc là tui chả biết làm cái gì ngoài code đâu nên là tui mong cục dàng tiếp tục giúp tui trong mấy cái mà tui tới bây giờ chưa làm được.

Câu chữ, nói năng của tui dở ẹc à nên là tui chỉ biết bày tỏ như vậy thôi á. Tui chưa bao giờ muốn một cuộc sống bình thường hết, chắc là từ nhỏ rồi, lúc nào tui cũng muốn làm gì đó lớn hơn tại tui nghĩ nó trong khả năng nhưng mà trước giờ tui chưa bao giờ có được cái lý do để làm vậy hết tui chỉ nghĩ làm một cái gì đó lớn thôi, bây giờ chắc là có rồi. Ngày nào em cũng phải chi li từng tí từng đồng tui buồn lắm nên chắc từ bao giờ trong đầu tui hằn cái mục tiêu là làm để bà muốn gì có đó rồi. Đừng ghét tui tại tui làm nhiều nha tui ráng một ngày nào đó tui mua được một căn có phòng ngủ đủ to để tui ngồi vừa làm vừa nói chuyện với bà nha.

Nãy giờ viết mà tui cứ khóc thút thít á, sao mà bà biết được. Nói vậy thôi chớ lúc bà khóc bà không nói tui cũng có biết đâu. Chốt lại một câu á bữa sau tui mà có tí tí tiền tui giấu bà để rồi tui làm gì cho bà để bà vui.

Đạu phọng có biết tui thích nhất nhìn bà cười hong. Chắc là do tui mà lâu rồi cục dàng hong cười nhiều với tui nữa, cục dàng cười với bạn nhiều hơn tui chắc tại tui hong đủ hài ha. Tui như đứa con nít á nhìn thấy thì biết chứ không thấy cũng không biết kiểu gì cũng ăn được rồi lăn ra ngủ. Tui không biết làm sao hết chỉ mong bà cười với tui nhiều hơn thôi. Ước gì bà cũng được như mấy đứa nhỏ chỉ cần ăn xong ị bãi to đùng rồi lăn ra ngủ khỏi phải đi làm, khỏi phải nghĩ gì hết. Lâu lâu thấy tui dí thì chạy thục mạng thôi. Tui mà bắt được tui gõ cái bốp dô đầu.
Cảm ơn em nhiều nha, thời gian qua toàn em quan tâm cho anh.

Anh muốn viết eighteen pages front and back cơ mà chắc lần này có chừng vậy à. Biết đâu có phần sau nữa sao mà viết lên đây lỡ bà có bỏ tui đi á tui cũng hong láy lại đâu tui để đây chớ, như cái bức hình bà cười á tui để quài luôn, hong xoá được. Hồi đầu anh còn viết tay cơ, mà chữ vừa xấu vừa sai nhiều nên anh bỏ đi một mớ rồi. Tui cố cân bằng lại để tui được ở cạnh cục dàng của tui nhiều hơn nha. Mong là lần sau tui viết lại cho bà tui bớt khóc hỉ. À nếu mà có bản giấy chắc bà thấy mấy chỗ nhoè mực đồ á hẹ hẹ hẹ. Sao mà thấy được. Tui ráng cuối năm mua được cho cục dàng chiếc xe AB rồi cho cục dàng đi Huế chơi. Sang năm để tiền cho bà làm visa đi ăn vịt spin Bejing hỉ. Chắc hong thích ời. Vậy thôi ha. Tui biết là bà hong thích đi rồi. Hong sao.

Mấy nay không ăn mấy cái đồ ăn bậy bạ buổi tối nữa, lúc nào tui cũng thèm thèm á chắc tui thành con heo gióng bà mất tiêu ròi đúng hong. Sắp tới sinh nhật bà rồi hong biết tui có tổ chức cái sinh nhật không ra gì như mấy lần trước hong nữa. À vậy là năm ngoái có quà rồi năm nay chốt là quà bé tại tí ti nha. Năm nay bà có thích donut nữa hong hay là bánh bơ. Chắc hong thèm bánh nữa đâu ha lớn rồi mà cần gì ba cái bánh kem nữa, năm nay là đủ 18 tủi rồi làm người lớn rồi cần gì mấy đó nữa. Hay tui mua cho bà 10 bịch pate bà ăn chung với mấy đứa nhỏ nhà mình chắc vậy là oke ha 2 bịch pate với cây nến.

Thôi đi ngụ đi đừng đọc nữa nha hết sạch rồi. Lần sau tui viết cho bà dài hơn hay hơn nữa nha. Lần này có vậy thôi.

14/09
Yêu Kim Ngân nhất trên đời,
Quang thúi
        `,
        mood: "nostalgic"
    }
];
