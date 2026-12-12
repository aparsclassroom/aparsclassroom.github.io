const vidD = document.getElementById('video');
const clprc = document.getElementById('clprc');
function updateCourseLayout() {
    const mobile = window.matchMedia('(max-width: 600px)').matches;
    clprc.classList.toggle('fixed-bottom', mobile);
    vidD.style.position = mobile ? '' : 'sticky';
    document.body.style.paddingBottom = mobile ? '250px' : '';
}

updateCourseLayout();
window.addEventListener('resize', updateCourseLayout);

const teacherCarousel = document.querySelector('.jp-teacher-swiper');
if (teacherCarousel && window.Swiper) {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    new Swiper(teacherCarousel, {
        slidesPerView: 'auto',
        spaceBetween: 16,
        loop: true,
        speed: 7000,
        freeMode: { enabled: true, momentum: false },
        allowTouchMove: true,
        autoplay: prefersReducedMotion ? false : {
            delay: 0,
            disableOnInteraction: false,
            pauseOnMouseEnter: true
        }
    });
}

var tag = document.createElement('script');

tag.src = "https://www.youtube.com/iframe_api";
var firstScriptTag = document.getElementsByTagName('script')[0];
firstScriptTag.parentNode.insertBefore(tag, firstScriptTag);
var player;

function onYouTubeIframeAPIReady() {
    player = new YT.Player('player', {
        height: '390',
        width: '640',
        videoId: 'AwIaoBwnvEc',
        playerVars: { 'autoplay': 1, 'playsinline': 1 },
        events: {
            'onReady': onPlayerReady
        }
    });
}

function onPlayerReady(event) {
    document.getElementById('thumb').style.display = "none";
    event.target.setVolume(100);
    event.target.playVideo();
}

//const thumbImage = "https://quickchart.io/watermark?mainImageUrl=https%3A%2F%2Fi.postimg.cc%2FhvwSF8BP%2Fwithout-pic-01.jpg&markRatio=.9&position=bottom&markImageUrl=https%3A%2F%2Fchart.googleapis.com%2Fchart%3Fchst%3Dd_text_outline%26chld%3DFFFFFF%7C70%7Ch%7C000000%7Cb%7CEnrolled%3A%20";
var requestOptions = {
    method: 'GET',
    redirect: 'follow'
};
fetch(`https://${shopName2}/enrollment/combined?productCodes=${productCode},${productCode2}`, requestOptions)
    .then((res) => {
        return res.json()
    })
    .then((data) => {
        document.getElementById('enrolled').setAttribute('countTo', data.count + init);
        if (document.getElementById('enrolled')) {
            const countUp = new CountUp('enrolled', document.getElementById("enrolled").getAttribute("countTo"));
            if (!countUp.error) {
                countUp.start();
            } else {
                console.error(countUp.error);
            }
        }

    })
    .catch((err) => {
        console.log(err)
    })
