
<script>
        // Находим элементы
        const modal = document.getElementById('registerModal');
        const startBtn = document.querySelector('.btn-primary'); // Кнопка "Начать бесплатно"
        const loginBtn = document.querySelector('.btn-login');   // Кнопка "Войти"
        const form = document.getElementById('registerForm');

        // Функция открытия окна
        function openModal() {
            modal.style.display = 'flex';
        }

        // Функция закрытия окна
        function closeModal() {
            modal.style.display = 'none';
        }

        // Вешаем события на кнопки
        startBtn.addEventListener('click', (e) => {
            e.preventDefault(); // Отменяем переход по ссылке
            openModal();
        });

        loginBtn.addEventListener('click', openModal);

        // Закрытие при клике вне окна
        window.addEventListener('click', (e) => {
            if (e.target === modal) closeModal();
        });

        // Обработка отправки формы (пока просто выводим сообщение)
        form.addEventListener('submit', (e) => {
            e.preventDefault(); // Отменяем перезагрузку страницы
            alert('Ура! Форма отправлена. В следующем шаге мы научим её сохранять данные в базу.');
            closeModal();
        });
    </script>
