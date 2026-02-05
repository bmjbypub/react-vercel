import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

import prdImg1 from '../assets/images/temp/prd_list_img1.png';
import prdImg2 from '../assets/images/temp/prd_list_img2.png';

const products = [
  { img: prdImg1, name: 'YANG-NYEOM CHICKEN SAUCE_ORIGINAL', isNew: true },
  { img: prdImg2, name: 'HONEY CITRON TEA(HALAL)', isNew: false },
  { img: prdImg1, name: 'YANG-NYEOM CHICKEN SAUCE_ORIGINAL', isNew: false },
  { img: prdImg2, name: 'HONEY CITRON TEA(HALAL)', isNew: false },
  { img: prdImg1, name: 'YANG-NYEOM CHICKEN SAUCE_ORIGINAL', isNew: false },
  { img: prdImg2, name: 'HONEY CITRON TEA(HALAL)', isNew: false },
  { img: prdImg1, name: 'YANG-NYEOM CHICKEN SAUCE_ORIGINAL', isNew: false },
  { img: prdImg2, name: 'HONEY CITRON TEA(HALAL)', isNew: false },
  { img: prdImg1, name: 'YANG-NYEOM CHICKEN SAUCE_ORIGINAL', isNew: false },
  { img: prdImg2, name: 'HONEY CITRON TEA(HALAL)', isNew: false },
];

export default function ProductSection() {
  return (
    <section className="main_prd_list max_1440">
      <div className="inner">
        <h4 className="tit_depth4" data-aos="fade-up">
          Product
        </h4>
        <div data-aos="fade-up">
          <Swiper
            modules={[Navigation, Pagination]}
            pagination={{
              el: '.main_prd_list .swiper-pagination',
              type: 'fraction',
              formatFractionCurrent: (number) => ('' + number).slice(-2),
              formatFractionTotal: (number) => ('' + number).slice(-2),
              renderFraction: (currentClass, totalClass) =>
                `<span class="${currentClass}"></span> / <span class="${totalClass}"></span>`,
            }}
            navigation={{
              nextEl: '.main_prd_list .swiper-button-next',
              prevEl: '.main_prd_list .swiper-button-prev',
            }}
            speed={800}
            slidesPerView={1}
            breakpoints={{
              1024: {
                slidesPerView: 4,
                spaceBetween: 40,
                slidesPerGroup: 4,
              },
            }}
            className="slider"
          >
            {products.map((prd, i) => (
              <SwiperSlide key={i} className={prd.isNew ? 'new' : ''}>
                <a href="#">
                  <div className="img_area">
                    <div className="img_wrap">
                      <img src={prd.img} alt="" />
                    </div>
                  </div>
                  <p className="txt_item">{prd.name}</p>
                </a>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
        <div className="controls" data-aos="fade-up">
          <div className="swiper-pagination"></div>
          <a href="#" className="swiper-button-prev btn_prev">
            <span className="sr_only">이전 페이지로</span>
          </a>
          <a href="#" className="swiper-button-next btn_next">
            <span className="sr_only">다음 페이지로</span>
          </a>
        </div>
      </div>
    </section>
  );
}
