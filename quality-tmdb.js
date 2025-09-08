(function () {
    // Добавляем плашку с качеством
    function addQualityLabel(card, quality) {
        if (!card || card.querySelector('.quality-label')) return;

        let label = document.createElement('div');
        label.classList.add('quality-label');
        label.innerText = quality;

        Object.assign(label.style, {
            position: 'absolute',
            bottom: '6px',
            right: '6px',
            padding: '2px 6px',
            background: 'rgba(0,0,0,0.7)',
            color: 'white',
            fontSize: '12px',
            borderRadius: '4px',
            zIndex: '5'
        });

        let view = card.querySelector('.card__view');
        if (view) view.appendChild(label);
    }

    // Слушаем событие создания карточки
    Lampa.Listener.follow('full', function (e) {
        if (e.type === 'start' && e.card && e.data) {
            let card = e.card;

            // 🔹 Пока для теста — рандомное качество
            let qualities = ['HD', '720p', '1080p', '4K'];
            let quality = qualities[Math.floor(Math.random() * qualities.length)];

            addQualityLabel(card, quality);
        }
    });

    console.log('Плагин quality-tmdb.js загружен');
})();
