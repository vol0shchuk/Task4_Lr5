let imagesArray = [
    {
        path: 'img/dog1.jpg',
        title: 'Собака 1',
        description: 'Веселий золотистий ретривер'
    },
    {
        path: 'img/dog2.jpg',
        title: 'Собака 2',
        description: 'Маленький шпіц на прогулянці'
    },
    {
        path: 'img/dog3.jpg',
        title: 'Собака 3',
        description: 'Хаскі у засніженому лісі'
    },
    {
        path: 'img/dog4.jpg',
        title: 'Собака 4',
        description: 'Спокійна німецька вівчарка'
    }
];

function initPhotoRotator(divId, images) {
    const container = document.getElementById(divId);

    let current = 0;

    const header = document.createElement('div');
    const img = document.createElement('img');
    const title = document.createElement('div');
    const description = document.createElement('div');
    const controls = document.createElement('div');
    const prev = document.createElement('span');
    const next = document.createElement('span');

    controls.className = "controls";
    prev.className = "link";
    next.className = "link";

    prev.textContent = "Назад";
    next.textContent = "Вперед";

    header.id = "header";
    title.id = "title";
    description.id = "description";

    controls.appendChild(prev);
    controls.appendChild(next);

    container.appendChild(header);
    container.appendChild(img);
    container.appendChild(title);
    container.appendChild(description);
    container.appendChild(controls);

    function update() {
        img.src = images[current].path;
        title.textContent = images[current].title;
        description.textContent = images[current].description;

        header.textContent = `${current + 1} / ${images.length}`;

        prev.classList.toggle("hidden", current === 0);
        next.classList.toggle("hidden", current === images.length - 1);
    }

    prev.onclick = () => {
        if (current > 0) {
            current--;
            update();
        }
    };

    next.onclick = () => {
        if (current < images.length - 1) {
            current++;
            update();
        }
    };

    update();
}

initPhotoRotator('rotator', imagesArray);
