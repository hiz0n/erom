// 윈도우 실행 섹션 1 이벤트
window.addEventListener("load", () => {
    let sec1Window = document.querySelector('.sec1Window')
    sec1Window.classList.add('active')

    startSlide();
    startAutoSlide();
})

// 섹션 1 이미지 슬라이드

// 섹션 1 이미지
let sec1ImgSlide = document.querySelector('.sec1ImgSlide')
// 5개의 이미지를 가지고 있는 큰 박스
let sec1ImgTotal = document.querySelectorAll('.sec1Img').length
// 섹션 1의 이미지 총 개수 = 7 
let count = 1;
// 1번 사진에서 시작
let imgWidth = 100;

// 섹션 1 이미지 move 버튼
let prevBtn = document.getElementById('prevBtn')
let nextBtn = document.getElementById('nextBtn')

// 색션 1 버튼 디스플레이
let sec1BtnDisplay = document.querySelector('.sec1BtnDisplay')
// 페이지 숫자 들어가는 자리
let actionBar = document.querySelector('.actionBar')
// 액션바의 길이


let animating = false;

function startSlide(){
    sec1ImgSlide.style.transition = 'none';
    moveImg();
    sec1ImgSlide.offsetHeight;
    sec1ImgSlide.style.transition = '';
}

sec1ImgSlide.addEventListener("transitionend", ()=>{
    fixloop()
    animating = false;
})

function moveImg(){
    animating = true;
    sec1ImgSlide.style.transform = `translateX(${-imgWidth*count}vw)`

    if(count == 0){
        sec1BtnDisplay.innerText = '05'
        actionBar.style.width = `calc((100% / 5) * 5)`
    }else if(count == sec1ImgTotal - 1){
        sec1BtnDisplay.innerText = '01'
        actionBar.style.width = `calc((100% / 5) * 1)`
    }else{
        sec1BtnDisplay.innerText = '0' + count
        actionBar.style.width = `calc((100% / 5) * ${count})`
    }

    if(sec1ImgSlide.style.transition === 'none'){
        animating = false;
    }
}

function fixloop(){
    // 첫번째 사진을 복사한 마지막 사진이라면
    if(count == sec1ImgTotal - 1){
        sec1BtnDisplay.innerText = '05'
        // 트랜지션 삭제
        sec1ImgSlide.style.transition = 'none'
        // 실질적 1번 사진으로 바꿔치기
        count = 1;
        // 무브 함수를 실행
        moveImg()
        sec1ImgSlide.offsetWidth
        sec1ImgSlide.style.transition = ''
        

        // 마지막 사진을 복사한 첫번째 사진이라면
    }else if(count == 0){
        sec1BtnDisplay.innerText = '01'
        // 트랜지션 삭제
        sec1ImgSlide.style.transition = 'none'
        // 실질적 5번 사진으로 바꿔치기
        count = 5;
        moveImg()
        sec1ImgSlide.offsetWidth
        sec1ImgSlide.style.transition = ''
    }
}

// 트랜지션이 진행 중이라면 버튼 클릭을 막음
sec1ImgSlide.addEventListener("transitionend", () => {
    fixloop()
    animating = false;
})

// 이전 이미지로
function prevImg(){
    if(animating){return}
    count--;
    moveImg()
}

// 다음 이미지로
function nextImg(){
    if(animating){return}
    count++;
    moveImg()
}

// 오토 슬라이드
let autoMoveImg;

// 페이지를 벗어났을 때 인터벌 차단
function startAutoSlide(){
    stopAutoSlide()
    autoMoveImg = setInterval(nextImg, 4000);
}

function stopAutoSlide(){
    if(autoMoveImg){clearInterval(autoMoveImg)}
}

prevBtn.addEventListener("click", () => {
    stopAutoSlide()
    prevImg()
    startAutoSlide()
})

nextBtn.addEventListener("click", () => {
    stopAutoSlide()
    nextImg()
    startAutoSlide()
})



window.addEventListener("scroll", () => {
    let sy = window.scrollY
    // 섹션 2 스크롤 이벤트
    let sec2 = document.getElementById('sec2')
    let sec2P = sec2.offsetTop
    let sec2TextBox = document.querySelector('.sec2TextBox')
    let sec2Icons = document.querySelectorAll('.sec2Icon')

    let sec3 = document.getElementById('sec3')
    let sec3P = sec3.offsetTop

    if((sy + window.innerHeight) > (sec2P + 200) && sy < sec3P){
        sec2TextBox.classList.add('active')
    }else{
        sec2TextBox.classList.remove('active')
    }

    if((sy + window.innerHeight) > (sec2P + 550) && sy < sec3P){
        sec2Icons.forEach(sec2Icon => sec2Icon.classList.add('active'))
    }else{
        sec2Icons.forEach(sec2Icon => sec2Icon.classList.remove('active'))
    }

    // 섹션 3 스크롤 이벤트
    let sec3AsideLeft = document.querySelector('.asideLeft')
    let sec3Imgs = document.querySelectorAll('.asideRight, .bsideLeft')
    let sec3BsideRight = document.querySelector('.bsideRight')

    let sec4 = document.getElementById('sec4')
    let sec4P = sec4.offsetTop

    if((sy + window.innerHeight) > (sec3P + 200) && sy < sec4P){
        sec3AsideLeft.classList.add('active')
        sec3BsideRight.classList.add('active')
    }else{
        sec3AsideLeft.classList.remove('active')
        sec3BsideRight.classList.remove('active')
    }

    sec3Imgs.forEach((img) => {
            if((sy + window.innerHeight) > (sec3P + 250) && sy < sec4P){
                img.classList.add('active')
            }else{
                img.classList.remove('active')
            }
        })

    //섹션 4 스크롤 이벤트
    let sec4SubTitle = document.querySelector('.sec4AsideText>h2')
    let sec4Title = document.querySelector('.sec4AsideText>h1')
    let sec4News = document.querySelectorAll('.news')

    let sec5 = document.getElementById('sec5')
    let sec5P = sec5.offsetTop

    if((sy + window.innerHeight) > (sec4P + 250) && sy < sec5P){
        sec4SubTitle.classList.add('active')
    }else{
        sec4SubTitle.classList.remove('active')
    }

    if((sy + window.innerHeight) > (sec4P + 450) && sy < sec5P){
        sec4Title.classList.add('active')
    }else{
        sec4Title.classList.remove('active')
    }

    sec4News.forEach((news, idx)=>{
        if((sy + window.innerHeight) > (sec4P + 250) && sy < sec5P){
        news.style.transitionDelay = `${0.3 * idx}s`
        news.classList.add('active')
        }else{
            news.style.transitionDelay = '0s'
            news.classList.remove('active')
        }
    })

    // 섹션 5 스크롤 이벤트
    let sec5SubTitle = document.querySelector('.sec5Text h2')
    let sec5Title = document.querySelector('.sec5Text h1')
    
    let sec5About = document.querySelectorAll('.about')

    let footer = document.getElementById('foot')
    let footerP = footer.offsetTop
    
    if((sy + window.innerHeight) > (sec5P + 200) && sy < footerP){
        sec5SubTitle.classList.add('active')
    }else{
        sec5SubTitle.classList.remove('active')
    }

    if((sy + window.innerHeight) > (sec5P + 350) && sy < footerP){
        sec5Title.classList.add('active')
    }else{
        sec5Title.classList.remove('active')
    }

    sec5About.forEach((about, idx)=>{
        if((sy + window.innerHeight) > (sec5P + 450) && sy < footerP){
            about.style.transitionDelay = `${0.3 * idx}s`
            about.classList.add('active')

            about.addEventListener('transitionend', function handler() {
            about.style.transitionDelay = '0s';
            about.removeEventListener('transitionend', handler);
        });
        }else{
            about.style.transitionDelay = '0s'
            about.classList.remove('active')
        }
    })
})

// 고정된 top 버튼 클릭 시 top으로 이동
function moveTop(){
    window.scroll({
        top: 0,
        left: 0,
        behavior: "smooth"
    })
}

// 네비 서브메뉴 호버
let navs = document.querySelectorAll('nav>div')
console.log(navs)
// let submenus = document.querySelectorAll('.nav1Box')

navs.forEach(nav=>{
    let submenu = nav.querySelector('.nav1Box')
    
    nav.addEventListener("mouseenter", ()=>{
        submenu.classList.add('active')
    })

    nav.addEventListener("mouseleave", ()=>{
        submenu.classList.remove('active')
    })
})

// 햄버거 메뉴
let moreMenu = document.querySelector('.moreMenu')
let hamburgerMenu = document.querySelector('.hamburgerMenu')
let outHamburgerBtn = document.querySelector('.outHamburgerBtn')

moreMenu.addEventListener("click", ()=>{
    hamburgerMenu.classList.add('active')
    document.body.classList.add('noScroll')
})

outHamburgerBtn.addEventListener("click", ()=>{
    hamburgerMenu.classList.remove('active')
    document.body.classList.remove('noScroll')
})

// 패밀리 사이트
let familyClick = document.querySelector('.familyClick')
let familySiteArrow = document.querySelector('.familySiteArrow')

familySiteArrow.addEventListener("click", ()=>{
    familyClick.classList.toggle('active')
    familySiteArrow.classList.toggle('active')
})