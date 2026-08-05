import React, { useState, useEffect, useRef } from "react";

function ScrollButton() {
  const [scrollText, setScrollText] = useState("Swipe down");
  const btnRef = useRef(null);

  useEffect(() => {
    function onScroll() {
      const scrollBtn = btnRef.current;
      if (!scrollBtn) return;

      if (window.scrollY > 100) {
        scrollBtn.classList.add("scroll-top");
        setScrollText("Swipe up");
      } else {
        scrollBtn.classList.remove("scroll-top");
        setScrollText("Swipe down");
      }
    }

    window.addEventListener("scroll", onScroll);
    // run once to set initial state
    onScroll();

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  function scrollToTopOrBottom() {
    const scrollBtn = btnRef.current;
    if (!scrollBtn) return;

    if (scrollBtn.classList.contains("scroll-top")) {
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    } else {
      window.scrollTo({
        top: document.body.scrollHeight,
        behavior: "smooth",
      });
    }
  }

  return (
    <button id="scroll-btn" ref={btnRef} onClick={scrollToTopOrBottom}>
      <span id="scroll-text">{scrollText}</span>
    </button>
  );
}

export default ScrollButton;
