import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const FloatingCircles = () => {
  const ball1 = useRef(null);
  const ball2 = useRef(null);
  const ball3 = useRef(null);
  const ball4 = useRef(null);
  const ball5 = useRef(null);

  useEffect(() => {
    // حركة خفيفة لجميع الكرات
    gsap.to([ball1.current, ball2.current, ball3.current, ball4.current, ball5.current], {
      y: "+=20",
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
      duration: 3,
      stagger: 0.2,
    });

    // حركة السكرول لكل كورة بشكل مختلف
    gsap.to(ball1.current, {
      x: 100,
      y: -100,
      scrollTrigger: {
        trigger: ball1.current,
        start: "top bottom",
        scrub: true,
      },
    });

    gsap.to(ball2.current, {
      x: -100,
      y: 100,
      scrollTrigger: {
        trigger: ball2.current,
        start: "top bottom",
        scrub: true,
      },
    });

    gsap.to(ball3.current, {
      x: 150,
      y: -150,
      scrollTrigger: {
        trigger: ball3.current,
        start: "top bottom",
        scrub: true,
      },
    });

    gsap.to(ball4.current, {
      x: -150,
      y: -120,
      scrollTrigger: {
        trigger: ball4.current,
        start: "top bottom",
        scrub: true,
      },
    });

    gsap.to(ball5.current, {
      x: 120,
      y: 150,
      scrollTrigger: {
        trigger: ball5.current,
        start: "top bottom",
        scrub: true,
      },
    });
  }, []);

  return (
    <>
      <div
        ref={ball1}
        className="absolute top-[15%] left-[10%] w-28 h-28 rounded-full shadow-2xl"
        style={{
          background: 'radial-gradient(circle at 30% 30%, rgba(250, 204, 21, 0.6), rgba(245, 158, 11, 0.4))',
          backdropFilter: 'blur(10px)',
          border: '1px solid rgba(250, 204, 21, 0.2)',
        }}
      ></div>

      <div
        ref={ball2}
        className="absolute bottom-[10%] right-[15%] w-24 h-24 rounded-full shadow-xl"
        style={{
          background: 'radial-gradient(circle at 70% 70%, rgba(251, 191, 36, 0.5), rgba(245, 158, 11, 0.3))',
          backdropFilter: 'blur(10px)',
          border: '1px solid rgba(251, 191, 36, 0.2)',
        }}
      ></div>

      <div
        ref={ball3}
        className="absolute top-[35%] right-[20%] w-20 h-20 rounded-full shadow-2xl"
        style={{
          background: 'radial-gradient(circle at 40% 40%, rgba(250, 204, 21, 0.7), rgba(245, 158, 11, 0.5))',
          backdropFilter: 'blur(10px)',
          border: '1px solid rgba(250, 204, 21, 0.3)',
        }}
      ></div>

      <div
        ref={ball4}
        className="absolute bottom-[20%] left-[25%] w-16 h-16 rounded-lg shadow-lg"
        style={{
          background: 'radial-gradient(circle at 50% 50%, rgba(251, 191, 36, 0.6), rgba(245, 158, 11, 0.4))',
          backdropFilter: 'blur(10px)',
          border: '1px solid rgba(251, 191, 36, 0.2)',
        }}
      ></div>

      <div
        ref={ball5}
        className="absolute top-[25%] left-[50%] w-20 h-20 rounded-full shadow-2xl"
        style={{
          background: 'radial-gradient(circle at 60% 60%, rgba(250, 204, 21, 0.5), rgba(245, 158, 11, 0.3))',
          backdropFilter: 'blur(10px)',
          border: '1px solid rgba(250, 204, 21, 0.2)',
        }}
      ></div>
    </>
  );
};

export default FloatingCircles;
