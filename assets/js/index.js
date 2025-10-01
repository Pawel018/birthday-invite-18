window.addEventListener('DOMContentLoaded', () => {
    initAudio()
    initAds()
})

function initAudio() {
    const audio = document.querySelector('#audio')
    audio.volume = 1

    document.addEventListener('click', () => {
        audio.play()
    }, {once: true})

    const video = document.querySelector('#video')
    video.addEventListener('play', () => {
        audio.pause()
    })

    video.addEventListener('pause', () => {
        audio.play()
    })
}

function _getRandomAds() {
    const availableAds = [
        {
            id: 1,
            name: 'hjkdfhjkdhjkdkj',
            ext: 'gif',
            width: 300,
            height: 250,
            close_btn_color: 'white'
        },
        {
            id: 2,
            name: 'ysyshiuasa',
            ext: 'gif',
            width: 282,
            height: 242,
            close_btn_color: 'black'
        },
        {
            id: 3,
            name: 'poiiopopioip',
            ext: 'png',
            width: 640,
            height: 640,
            close_btn_color: 'black'
        },
        {
            id: 4,
            name: 'bogdan',
            ext: 'gif',
            width: 290,
            height: 247,
            close_btn_color: 'black'
        },
        {
            id: 5,
            name: 'gambling',
            ext: 'gif',
            width: 640,
            height: 360,
            close_btn_color: 'red'
        },
        {
            id: 6,
            name: 'gambling_help',
            ext: 'gif',
            width: 498,
            height: 498,
            close_btn_color: 'black'
        },
        {
            id: 7,
            name: 'gra_mobilna',
            ext: 'gif',
            width: 640,
            height: 640,
            close_btn_color: 'white'
        },
        {
            id: 8,
            name: 'haram_waler',
            ext: 'gif',
            width: 640,
            height: 572,
            close_btn_color: 'white'
        },
        {
            id: 9,
            name: 'pepsi',
            ext: 'gif',
            width: 640,
            height: 486,
            close_btn_color: 'white'
        },
        {
            id: 10,
            name: 'sponge',
            ext: 'gif',
            width: 640,
            height: 640,
            close_btn_color: 'blue'
        }
    ]

    return availableAds[Math.floor(Math.random() * availableAds.length)];
}

function _createFloatingAd(options = {}) {
    const {
        containerSelector = 'main.container__content',
        content = '<div style="padding:12px;text-align:center">REKLAMA</div>',
        closeBtnColor = 'black'
    } = options

    const container = document.querySelector(containerSelector)
    if (!container) {
        return
    }

    const style = window.getComputedStyle(container)
    if (!/relative|absolute|fixed/.test(style.position)) {
        container.style.position = 'relative'
    }

    const ad = document.createElement('div')
    ad.className = 'floating-ad'

    const slot = document.createElement('div')
    slot.className = 'floating-ad__slot'
    slot.innerHTML = content

    const closeBtn = document.createElement('button')
    closeBtn.className = 'floating-ad__close'
    closeBtn.innerHTML = '&times;'
    closeBtn.style.color = closeBtnColor

    ad.appendChild(slot)
    ad.appendChild(closeBtn)
    container.appendChild(ad)

    function getAdSize() {
        return {
            width: ad.offsetWidth,
            height: ad.offsetHeight
        };
    }

    function randomPosition() {
        const {width: adW, height: adH} = getAdSize()
        const maxX = container.clientWidth - adW
        const maxY = container.clientHeight - adH
        return {
            x: Math.floor(Math.random() * Math.max(1, maxX)),
            y: Math.floor(Math.random() * Math.max(1, maxY))
        }
    }

    let startPos = randomPosition();
    ad.style.left = startPos.x + 'px';
    ad.style.top = startPos.y + 'px';

    function animateAd() {
        const {x: newX, y: newY} = randomPosition();
        anime({
            targets: ad,
            left: newX + 'px',
            top: newY + 'px',
            duration: 3000 + Math.random() * 2000,
            easing: 'easeInOutSine',
            complete: animateAd
        });
    }

    animateAd();

    closeBtn.addEventListener('click', () => {
        anime.remove(ad);
        ad.remove();
    })

    return ad
}

function initAds() {
    setInterval(() => {
        const ads = document.querySelectorAll('div.floating-ad')
        if (ads.length >= 4) {
            return
        }

        const adData = _getRandomAds()
        const adContent = `<img alt="reklama" style="width: 100%;height: 100%" src="assets/images/ads/${adData.name}.${adData.ext}">`

        const adHTML = _createFloatingAd({
            content: adContent,
            closeBtnColor: adData.close_btn_color
        })
        console.log(adHTML)
    }, 3000)
}