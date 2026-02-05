import { Player } from '@lottiefiles/react-lottie-player';
import esgImg from '../assets/images/common/main_esg1.jpg';
import esgJson from '../assets/json/esg1_201x201.json';

export default function EsgSection() {
  return (
    <section className="esg_manage max_1440">
      <div className="inner">
        <h3 className="tit_main" data-aos="fade-up">
          <span className="d_block">
            <span className="br">We will create</span>{' '}
            <span className="br">future value</span>
          </span>{' '}
          <span className="br">and a sustainable</span>{' '}
          <span className="br">food culture.</span>
        </h3>
        <div className="esg_cont_wrap" data-aos="fade-up">
          <div className="esg_cont">
            <div className="img_area">
              <div className="img_wrap">
                <img
                  src={esgImg}
                  alt="Environment Society Governance"
                />
              </div>
              <div className="lt_wrap">
                <Player
                  src={esgJson}
                  speed={1}
                  autoplay
                  loop
                  style={{ width: '100%', height: '100%' }}
                />
              </div>
            </div>
            <div className="txt_wrap">
              <div className="tit_box">
                <strong className="tit">
                  Environment
                  <br />
                  Society
                  <br />
                  Governance
                </strong>
              </div>
              <div className="desc">
                <p>
                  "We take meaningful steps to create a world of
                  happiness through taste, and harmonizing with nature."
                </p>
                <a
                  href="#"
                  className="btn_more"
                  title="ESG경영 소개 더보기"
                >
                  <span className="sr_only">더보기</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
