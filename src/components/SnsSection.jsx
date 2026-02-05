import { useEffect, useState, useRef } from 'react';
import SwiperCore from 'swiper';
import 'swiper/css';

import temp from '../assets/images/temp/temp.jpg';
import temp2 from '../assets/images/temp/temp2.jpg';
import temp3 from '../assets/images/temp/temp3.jpg';
import temp4 from '../assets/images/temp/temp4.jpg';
import temp5 from '../assets/images/temp/temp5.jpg';
import temp6 from '../assets/images/temp/temp6.jpg';

const snsPosts = [
  {
    img: temp,
    title:
      'Bodle Bodle Cheese Ramen Brand Day in Thailand🇹🇭K-Ramen Brand...',
  },
  {
    img: temp2,
    title:
      'Bodle Bodle Stir-Fry Cheese Ramen🧀Do you remember the previous...',
  },
  {
    img: temp3,
    title:
      'What\'s for dinner?🤨⠀Mine\'s "Otoki Spicy Cheese Ramen"!',
  },
  {
    img: temp4,
    title:
      "✨Trendy K-PLACE X K-FOOD✨ Season 11Do you know 'JEON'?",
  },
  {
    img: temp5,
    title:
      "WELCOME TO TTOGI's KITCHEN Ep.2👨‍🍳The 2nd K-food that we...",
  },
  {
    img: temp6,
    title:
      "Food tour around the world with Yellows🌎It's time to reveal the...",
  },
];

export default function SnsSection() {
  const containerRef = useRef(null);
  const swiperInstanceRef = useRef(null);

  useEffect(() => {
    function initSwiper() {
      const ww = window.innerWidth;

      if (ww <= 1023) {
        // 모바일: Swiper 초기화
        if (!swiperInstanceRef.current && containerRef.current) {
          swiperInstanceRef.current = new SwiperCore(containerRef.current, {
            speed: 600,
            slidesPerView: 1.15,
            spaceBetween: 15,
          });
        }
      } else {
        // 데스크탑: Swiper 제거
        if (swiperInstanceRef.current) {
          swiperInstanceRef.current.destroy(true, true);
          swiperInstanceRef.current = null;
        }
      }
    }

    initSwiper();
    window.addEventListener('resize', initSwiper);

    return () => {
      window.removeEventListener('resize', initSwiper);
      if (swiperInstanceRef.current) {
        swiperInstanceRef.current.destroy(true, true);
        swiperInstanceRef.current = null;
      }
    };
  }, []);

  return (
    <section className="ottogi_sns max_1440">
      <div className="inner">
        <div className="tit_wrap">
          <h4 className="tit_depth4" data-aos="fade-up">
            SNS
          </h4>
          <a href="#" className="btn_more" title="오뚜기 SNS 더보기">
            더보기
          </a>
        </div>
        <div className="tab_cont_wrap">
          <div
            ref={containerRef}
            className="swiper-container slide1 tab_cont active"
            title="열림"
          >
            <ul className="swiper-wrapper list">
              {snsPosts.map((post, i) => (
                <li className="swiper-slide" key={i}>
                  <a href="#" target="_blank" title="새창열림">
                    <p className="sns_id">otoki_daily</p>
                    <div className="img_box">
                      <img src={post.img} alt="" />
                    </div>
                    <div className="txt_box">
                      <p className="tit">{post.title}</p>
                    </div>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
