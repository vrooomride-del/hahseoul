$(function() {
    // aos
    init_aos();

    // mb ham menu
    var burger = $('.mobile-header-nav-btn');
    burger.each(function(index){
        $(this).on('click', function(e){
            e.preventDefault();
            $(this).toggleClass('active');

            if ($(this).hasClass('active')) {
                $('.header-gnb-wrap').addClass('active');
            } else {
                $('.header-gnb-wrap').removeClass('active');
            }
        });
    });
})

function init_aos() {
    AOS.init({
        duration: 1000,
        easing: "ease-in-back",
        once: false
    });
}


// main app 선언
$app = document.querySelector('main#app');

// window 타입이 아닐 경우 layout 관련된 사항 실행
if (!$app.classList.contains('app-window-type')) {
    $header_el = document.querySelector('#header');
    $header_logo = document.querySelector('#logo-img');
    let header_height = $header_el.offsetHeight;
    let scrolled = document.querySelector('html').scrollTop;

    let scroll_header = () => {
        if(scrolled > header_height){
            $header_el.classList.remove('top');
            $header_el.classList.add('scroll');
        } else {
            $header_el.classList.remove('scroll');
            $header_el.classList.add('top');
        }
    }
    scroll_header();

    window.addEventListener('scroll', () => {
        scrolled = document.querySelector('html').scrollTop;
        scroll_header();
    });

    // window resize
    window.addEventListener('resize', function() {

    });
}

function changeLanguage(page) {
    if (!page) return;
    window.location.href = page;
}

document.addEventListener("DOMContentLoaded", function () {
    // faq btn click event
    const faqBtns = document.querySelectorAll(".faq .question-wrap");

    faqBtns.forEach(btn => {
        btn.addEventListener("click", (e) => {
            e.preventDefault();
            const item = btn.closest(".item-faq");
            if (!item) return;
            item.classList.toggle("active");
        });
    });

    const moreBtn = document.querySelector(".btn-more");
    if (!moreBtn) return;

    moreBtn.addEventListener("click", (e) => {
        e.preventDefault();
        document.querySelectorAll(".faq-list .item.hidden-item").forEach(el => {
            el.classList.remove("hidden-item");
        });
        // 한 번 실행 후 숨김
        moreBtn.classList.add("hidden");
    });
});



