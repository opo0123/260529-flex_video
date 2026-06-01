window.addEventListener("load", () => {
  const items = document.querySelectorAll("article");
  const aside = document.querySelector("aside");
  // aside 안의 span
  const close = aside.querySelector("span");

  items.forEach((item) => {
    // article 호버 시 영상 플레이
    item.addEventListener("mouseenter", (e) => {
      // console.log(e.currentTarget); // 각 article 찍힘
      e.currentTarget.querySelector("video").play();
    });
    // 마우스 떼면 정지
    item.addEventListener("mouseleave", (e) => {
      e.currentTarget.querySelector("video").pause();
    });

    // 클릭 시 해당 article의 내용 가져오기
    item.addEventListener("click", (e) => {
      let title = e.currentTarget.querySelector("h2").innerText; // 태그 안의 텍스트
      let txt = e.currentTarget.querySelector("p").innerText; // 태그 안의 텍스트
      let vidSrc = e.currentTarget.querySelector("video").getAttribute("src"); // 태그(video) 안의 속성(src)

      // aside에 할당
      aside.querySelector("h1").innerText = title;
      aside.querySelector("p").innerText = txt;
      aside.querySelector("video").setAttribute("src", vidSrc);

      // aside 보이게
      aside.classList.add("on");

      // aside video 재생
      aside.querySelector("video").play();

      // 스크롤 제거
      document.body.style.overflow = "hidden";
      // 스크롤 맨 위로 이동
      window.scrollTo({
        top: 0,
      });
    });
  });
  // close 클릭 시
  close.addEventListener("click", () => {
    aside.classList.remove("on");
    aside.querySelector("video").pause();
    // 스크롤 다시 생성 (반응형)
    document.body.style.overflow = "auto";
  });
});
