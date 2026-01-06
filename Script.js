// --- PHẦN 1: CẤU HÌNH HIỆU ỨNG MATRIX ---
const canvas = document.getElementById('matrixCanvas');
const ctx = canvas.getContext('2d');

// Thiết lập kích thước full màn hình
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

// Các ký tự sẽ rơi (Katakana Nhật + Latin + Số)
const katakana = 'HAPPYBIRTHDAY';
const latin = 'LOVEYOU';
const nums = 'DUYEN';
const alphabet = katakana + latin ;

const fontSize = 16;
const columns = canvas.width / fontSize;
const rainDrops = [];

// Khởi tạo vị trí giọt mưa
for(let x = 0; x < columns; x++) {
    rainDrops[x] = 1;
}

// Hàm vẽ
const draw = () => {
    ctx.fillStyle = 'rgba(0, 0, 0, 0.05)'; // Tạo vết mờ đuôi
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = '#ff69b4'; // Màu chữ rơi (Hồng)
    ctx.font = fontSize + 'px monospace';

    for(let i = 0; i < rainDrops.length; i++) {
        const text = alphabet.charAt(Math.floor(Math.random() * alphabet.length));
        ctx.fillText(text, i * fontSize, rainDrops[i] * fontSize);

        if(rainDrops[i] * fontSize > canvas.height && Math.random() > 0.975){
            rainDrops[i] = 0;
        }
        rainDrops[i]++;
    }
};

// Chạy hiệu ứng vẽ (tốc độ 30ms)
setInterval(draw, 60);


// --- PHẦN 2: KỊCH BẢN THỜI GIAN (TIMELINE) ---
// Delay: Thời gian chờ tính bằng mili giây (1000ms = 1 giây)
const timeline = [
    { id: 'step1', delay: 1000 },  // Số 3
    { id: 'step2', delay: 2000 },  // Số 2
    { id: 'step3', delay: 3000 },  // Số 1
    { id: 'step4', delay: 4000 },  // Happy Birthday
    { id: 'step5', delay: 7000 },  // Tên
    { id: 'step6', delay: 10000 }, // Tuổi
    { id: 'step7', delay: 12000 }, // Ngày sinh
    { id: 'step8', delay: 15000 }  // Tim + Lời chúc
];

const music = document.getElementById('bgMusic');

function runSequence() {
    // Thử phát nhạc
    music.play().catch(error => {
        console.log("Trình duyệt chặn phát nhạc tự động. Cần tương tác.");
    });

    timeline.forEach(item => {
        setTimeout(() => {
            // Ẩn tất cả các bước (reset)
            document.querySelectorAll('.text-step').forEach(el => el.style.display = 'none');
            // Hiện bước hiện tại
            const element = document.getElementById(item.id);
            if(element) {
                element.style.display = 'block';
            }
        }, item.delay);
    });
}

// --- PHẦN 3: XỬ LÝ SỰ KIỆN CLICK ĐỂ BẮT ĐẦU ---
// Tạo dòng chữ nhắc nhở click
const hint = document.createElement('div');
hint.innerText = "Chạm vào màn hình để bắt đầu ❤️";
hint.style.color = "white";
hint.style.zIndex = "999";
hint.style.position = "absolute";
hint.style.top = "50%";
hint.style.left = "50%";
hint.style.transform = "translate(-50%, -50%)";
hint.style.cursor = "pointer";
hint.style.fontSize = "1.2rem";
hint.id = "start-hint";
document.body.appendChild(hint);

// Khi click chuột thì bắt đầu chạy
document.body.addEventListener('click', () => {
    const hintEl = document.getElementById('start-hint');
    if(hintEl) {
        hintEl.remove(); // Xóa dòng nhắc nhở
        runSequence();   // Chạy kịch bản
    }
}, { once: true }); // Chỉ bắt sự kiện 1 lần