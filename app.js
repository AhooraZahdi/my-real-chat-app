document.addEventListener('DOMContentLoaded', () => {
    const chatForm = document.getElementById('chat-form');
    const messageInput = document.getElementById('message-input');
    const usernameInput = document.getElementById('username');
    const messagesContainer = document.getElementById('messages');
    const statusElement = document.getElementById('connection-status');
    const statusDot = document.getElementById('connection-dot');

    // حالت اولیه: فرم ورود غیرفعال است تا کاربر نام کاربری را وارد کند
    messageInput.disabled = true;
    document.getElementById('send-button').disabled = true;
    usernameInput.value = localStorage.getItem('chatUsername') || '';

    // --- اتصال به سرور (بعداً تکمیل خواهد شد) ---
    // const socket = io('http://localhost:3000'); // این آدرس سرور واقعی ما خواهد بود

    // --- توابع کمکی ---

    function displayMessage(username, message, isMyMessage) {
        const messageDiv = document.createElement('div');
        
        // ساختار پیام
        messageDiv.className = `flex ${isMyMessage ? 'justify-end' : 'justify-start'}`;
        
        const bubble = document.createElement('div');
        bubble.className = `message-bubble ${isMyMessage ? 'my-message' : 'other-message'}`;
        
        // نمایش نام کاربر فقط برای پیام‌های دیگران
        if (!isMyMessage) {
            bubble.innerHTML = `<div class="font-bold text-xs mb-1 ${isMyMessage ? 'text-gray-700' : 'text-blue-700'}">${username}</div>`;
        }
        
        bubble.innerHTML += `<div>${message}</div>`;
        
        messageDiv.appendChild(bubble);
        messagesContainer.appendChild(messageDiv);
        
        // اسکرول به پایین
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
    }

    // --- مدیریت ورود کاربر ---
    usernameInput.addEventListener('change', () => {
        const username = usernameInput.value.trim();
        if (username) {
            localStorage.setItem('chatUsername', username);
            messageInput.disabled = false;
            document.getElementById('send-button').disabled = false;
            messageInput.focus();
        } else {
            messageInput.disabled = true;
            document.getElementById('send-button').disabled = true;
        }
    });

    // --- مدیریت ارسال فرم (فعلاً فقط نمایش لوکال) ---
    chatForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const username = usernameInput.value.trim();
        const message = messageInput.value.trim();

        if (username && message) {
            // **اینجا باید پیام به سرور ارسال شود (socket.emit('chat message', ...))**
            
            // نمایش فوری پیام خودی (شبیه‌سازی)
            displayMessage(username, message, true);
            
            messageInput.value = ''; // پاک کردن باکس متن
            messageInput.focus();
        }
    });

    // --- تنظیمات اولیه وضعیت اتصال (به دلیل عدم وجود سرور، همیشه در حال اتصال می‌ماند) ---
    statusElement.textContent = 'آماده برای اتصال';
    statusDot.className = 'w-3 h-3 bg-yellow-500 rounded-full mr-2';
});
