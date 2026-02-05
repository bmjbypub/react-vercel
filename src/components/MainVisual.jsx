import { useEffect, useRef, useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import {
  Navigation,
  Pagination,
  Autoplay,
  Controller,
} from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

import slide4Pc from '../assets/images/temp/main_slide4_pc.jpg';
import slide4Mo from '../assets/images/temp/main_slide4.jpg';
import slide4PcBtn from '../assets/images/temp/main_slide4_pc_btn.png';
import slide4MoBtn from '../assets/images/temp/main_slide4_btn.png';
import slide5Pc from '../assets/images/temp/main_slide5_pc.jpg';
import slide5Mo from '../assets/images/temp/main_slide5.jpg';
import slide5PcBtn from '../assets/images/temp/main_slide5_pc_btn.png';
import slide5MoBtn from '../assets/images/temp/main_slide5_btn.png';
import slide6Pc from '../assets/images/temp/main_slide6_pc.jpg';
import slide6Mo from '../assets/images/temp/main_slide6.jpg';
import slide6PcBtn from '../assets/images/temp/main_slide6_pc_btn.png';
import slide6MoBtn from '../assets/images/temp/main_slide6_btn.png';
import slide7Pc from '../assets/images/temp/main_slide7_pc.jpg';
import slide7Mo from '../assets/images/temp/main_slide7.jpg';
import slide7PcBtn from '../assets/images/temp/main_slide7_pc_btn.png';
import slide7MoBtn from '../assets/images/temp/main_slide7_btn.png';
import slide0Mo from '../assets/images/temp/main_slide0.jpg';
import slide1Pc from '../assets/images/temp/main_slide1_pc.jpg';
import slide1Mo from '../assets/images/temp/main_slide1.jpg';
import slide2Pc from '../assets/images/temp/main_slide2_pc.jpg';
import slide2Mo from '../assets/images/temp/main_slide2.jpg';
import slide3Pc from '../assets/images/temp/main_slide3_pc.jpg';
import slide3Mo from '../assets/images/temp/main_slide3.jpg';

const imageSlides = [
  { pc: slide4Pc, mo: slide4Mo, pcBtn: slide4PcBtn, moBtn: slide4MoBtn },
  { pc: slide5Pc, mo: slide5Mo, pcBtn: slide5PcBtn, moBtn: slide5MoBtn },
  { pc: slide6Pc, mo: slide6Mo, pcBtn: slide6PcBtn, moBtn: slide6MoBtn },
  { pc: slide7Pc, mo: slide7Mo, pcBtn: slide7PcBtn, moBtn: slide7MoBtn },
];

const textSlides = [
  { pc: slide1Pc, mo: slide1Mo },
  { pc: slide2Pc, mo: slide2Mo },
  { pc: slide3Pc, mo: slide3Mo },
];

export default function MainVisual() {
  const [isPaused, setIsPaused] = useState(false);
  const swiperRef = useRef(null);

  useEffect(() => {
    setTimeout(() => {
      document
        .querySelectorAll('.main_visual .video')
        .forEach((el) => el.classList.add('on'));
      document
        .querySelectorAll('.main_visual .tit_slide')
        .forEach((el) => el.classList.add('on'));
      document
        .querySelectorAll('.main_visual .msg_hidden')
        .forEach((el) => el.classList.add('on'));
    }, 800);
  }, []);

  const handlePause = () => {
    if (swiperRef.current) {
      swiperRef.current.autoplay.stop();
      setIsPaused(true);
    }
  };

  const handlePlay = () => {
    if (swiperRef.current) {
      swiperRef.current.autoplay.start();
      setIsPaused(false);
    }
  };

  return (
    <section className="main_visual">
      <div className="inner">
        <Swiper
          modules={[Navigation, Pagination, Autoplay, Controller]}
          navigation={{
            nextEl: '.main_visual .swiper-button-next',
            prevEl: '.main_visual .swiper-button-prev',
          }}
          pagination={{
            el: '.main_visual .swiper-pagination',
            type: 'fraction',
            renderFraction: (currentClass, totalClass) =>
              `<span class="${currentClass}"></span><span> / </span><span class="${totalClass}"></span>`,
          }}
          autoplay={{
            delay: 3000,
            disableOnInteraction: false,
          }}
          speed={1000}
          loop={true}
          className="swiper-container"
          onSwiper={(swiper) => {
            swiperRef.current = swiper;
          }}
        >
          {/* Image slides with buttons */}
          {imageSlides.map((slide, i) => (
            <SwiperSlide key={`img-${i}`}>
              <div className="pc_visual">
                <img src={slide.pc} alt="" />
                <a href="#" className="btn_link">
                  <img src={slide.pcBtn} alt="" />
                </a>
              </div>
              <div className="mo_visual">
                <img src={slide.mo} alt="" />
                <a href="#" className="btn_link">
                  <img src={slide.moBtn} alt="" />
                </a>
              </div>
            </SwiperSlide>
          ))}

          {/* Video / hero slide */}
          <SwiperSlide data-swiper-autoplay="10000">
            <div className="pc_visual">
              <strong className="msg_hidden">
                WELCOME TO
                <br />
                OTOKI'S GLOBAL
                <br />
                INSTAGRAM
              </strong>
              <div className="slide_cont">
                <h2 className="tit_slide">
                  We contribute to the health <br />
                  and improve the dietary habits of all mankind
                </h2>
              </div>
            </div>
            <div className="mo_visual">
              <img src={slide0Mo} alt="" />
              <div className="slide_cont">
                <h2 className="tit_slide">
                  We contribute to the health <br />
                  and improve the dietary habits of all mankind
                </h2>
              </div>
            </div>
          </SwiperSlide>

          {/* Text slides */}
          {textSlides.map((slide, i) => (
            <SwiperSlide key={`text-${i}`}>
              <a href="#">
                <div className="pc_visual">
                  <img src={slide.pc} alt="" />
                </div>
                <div className="mo_visual">
                  <div className="slide_cont">
                    <h2 className="tit_slide">
                      We contribute to the health <br />
                      and improve the dietary habits of all mankind
                    </h2>
                  </div>
                  <img src={slide.mo} alt="" />
                </div>
              </a>
            </SwiperSlide>
          ))}
        </Swiper>

        <div className="controls">
          <div className="swiper-pagination"></div>
          <div className="swiper-pagination2"></div>
          <div className="btn_wrap">
            <button
              type="button"
              className="swiper-button-pause type2"
              style={{ display: isPaused ? 'none' : 'block' }}
              onClick={handlePause}
            >
              <span className="sr_only">전체 정지</span>
            </button>
            <button
              type="button"
              className="swiper-button-play type2"
              style={{ display: isPaused ? 'block' : 'none' }}
              onClick={handlePlay}
            >
              <span className="sr_only">전체 재생</span>
            </button>
          </div>
          <button
            type="button"
            className="swiper-button-prev type2"
          ></button>
          <button
            type="button"
            className="swiper-button-next type2"
          ></button>
        </div>
      </div>
    </section>
  );
}
