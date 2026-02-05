import { Player } from '@lottiefiles/react-lottie-player';

import clip1 from '../assets/images/common/clip1.jpg';
import clip1_1 from '../assets/images/common/clip1_1.jpg';
import clip2 from '../assets/images/common/clip2.jpg';
import clip2_1 from '../assets/images/common/clip2_1.jpg';
import clip3 from '../assets/images/common/clip3.jpg';
import clip3_1 from '../assets/images/common/clip3_1.jpg';
import clip4 from '../assets/images/common/clip4.jpg';
import clip4_1 from '../assets/images/common/clip4_1.jpg';

import about1Json from '../assets/json/about1_600x255.json';
import about2Json from '../assets/json/about2_420x290.json';
import about3Json from '../assets/json/about3_410x285.json';
import lab4Json from '../assets/json/lab4_567x689.json';

export default function AboutSection() {
  return (
    <section className="about_ottogi">
      <div className="inner">
        <i className="ico" data-aos="fade-up">
          <span className="sr_only">SCROLL</span>
        </i>
        <h3 className="tit_main" data-aos="fade-up">
          Delighting Taste World
          <br />
          Global Otoki
        </h3>
        <div className="item_wrap">
          {/* Item 1 */}
          <div className="item item1">
            <div className="img_box" data-aos="fade-up">
              <div className="thumb">
                <img src={clip1} alt="" className="fade1" />
                <img src={clip1_1} alt="" className="fade2" />
              </div>
              <div className="lt_wrap" data-aos="fade-up">
                <Player
                  src={about1Json}
                  speed={1}
                  autoplay
                  loop
                  style={{ width: '100%', height: '100%' }}
                />
              </div>
            </div>
            <div className="txt_box" data-aos="fade-up">
              <p className="tit">
                Superior Quality
                <br />
                <span className="point">Products</span>
              </p>
              <p className="desc">
                Otoki manufactures and delivers products using automated
                state-of-the-art production lines and in hygienic
                environments.
              </p>
              <a href="#" className="btn_more">
                <span className="sr_only">
                  Products &gt; items 페이지로 이동
                </span>
              </a>
            </div>
          </div>

          {/* Item 2 */}
          <div className="item item2">
            <div className="img_box" data-aos="fade-up">
              <div className="thumb">
                <svg className="svg">
                  <clipPath
                    id="my-clip-path3"
                    clipPathUnits="objectBoundingBox"
                  >
                    <path d="M0.5,1 C0.469,1,0.439,0.996,0.419,0.989 L0.049,0.855 C0.025,0.846,0,0.809,0,0.781 V0.219 C0,0.191,0.025,0.154,0.049,0.145 L0.419,0.011 C0.439,0.004,0.469,0,0.5,0 C0.531,0,0.561,0.004,0.581,0.011 L0.951,0.145 C0.975,0.154,1,0.191,1,0.219 V0.781 C1,0.809,0.975,0.846,0.951,0.855 L0.581,0.989 C0.561,0.996,0.531,1,0.5,1"></path>
                  </clipPath>
                </svg>
                <div className="clipped path3">
                  <img src={clip2} alt="" className="fade1" />
                  <img src={clip2_1} alt="" className="fade2" />
                </div>
              </div>
              <div className="lt_wrap" data-aos="fade-up">
                <Player
                  src={about2Json}
                  speed={1}
                  autoplay
                  loop
                  style={{ width: '100%', height: '100%' }}
                />
              </div>
            </div>
            <div className="txt_box" data-aos="fade-up">
              <p className="tit">
                For greater nutrition,
                <br />
                <span className="point">Since 1969</span>
              </p>
              <p className="desc">
                <span className="br_pc">
                  For over 50 years, Otoki's heartfelt food products
                </span>{' '}
                have been a source of nourishment for people.
              </p>
              <a href="#" className="btn_more">
                <span className="sr_only">overview 페이지로 이동</span>
              </a>
            </div>
          </div>

          {/* Item 3 */}
          <div className="item item3">
            <div className="img_box" data-aos="fade-up">
              <div className="thumb">
                <svg className="svg">
                  <clipPath
                    id="my-clip-path2"
                    clipPathUnits="objectBoundingBox"
                  >
                    <path d="M0.9,0.9 C0.633,1,0.367,1,0.1,0.9 C-0.033,0.633,-0.033,0.367,0.1,0.1 C0.367,-0.033,0.633,-0.033,0.9,0.1 C1,0.367,1,0.633,0.9,0.9"></path>
                  </clipPath>
                </svg>
                <div className="clipped path2">
                  <img src={clip3} alt="" className="fade1" />
                  <img src={clip3_1} alt="" className="fade2" />
                </div>
              </div>
              <div className="lt_wrap" data-aos="fade-up">
                <Player
                  src={about3Json}
                  speed={1}
                  autoplay
                  loop
                  style={{ width: '100%', height: '100%' }}
                />
              </div>
            </div>
            <div className="txt_box" data-aos="fade-up">
              <p className="tit">
                We are striving
                <br />
                to <span className="point">provide better food.</span>
              </p>
              <p className="desc">
                Otoki always experiencing the joy and fulfillment of
                creation. We present advanced food to humanity.
              </p>
              <a href="#" className="btn_more">
                <span className="sr_only">
                  overview_business 페이지로 이동
                </span>
              </a>
            </div>
          </div>

          {/* Item 4 */}
          <div className="item item4">
            <div className="img_box" data-aos="fade-up">
              <div className="thumb">
                <img src={clip4} alt="" className="fade1" />
                <img src={clip4_1} alt="" className="fade2" />
              </div>
              <div className="lt_wrap" data-aos="fade-up">
                <Player
                  src={lab4Json}
                  speed={1}
                  autoplay
                  loop
                  style={{ width: '100%', height: '100%' }}
                />
              </div>
            </div>
            <div className="txt_box" data-aos="fade-up">
              <p className="tit">
                <span className="point">Global OTOKI</span>
              </p>
              <p className="desc">
                Until the day Otoki is placed on the tables of{' '}
                <span className="br_pc">
                  people around the world, Otoki will continuously
                </span>{' '}
                listen to the needs of global customers.
              </p>
              <a href="#" className="btn_more">
                <span className="sr_only">overview 페이지로 이동</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
