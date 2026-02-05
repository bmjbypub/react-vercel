import brandMo from '../assets/images/temp/main_brand_mo.jpg';

export default function BrandStory() {
  return (
    <section className="brand_story">
      <div className="inner">
        <h3 className="tit_main" data-aos="fade-up">
          <span className="d_block">We believe</span>{' '}
          <span className="br">
            "delicious food starts
          </span>{' '}
          with fresh ingredients"
        </h3>
        <div className="visual">
          <img src={brandMo} alt="" />
          <div className="txt_wrap">
            <span className="ottogi" data-aos="fade-up">
              OTOKI
            </span>
            <div className="d_flex" data-aos="fade-up">
              <span className="brand">BRAND</span>
              <span className="story">STORY</span>
            </div>
            <p className="desc" data-aos="fade-up">
              Otoki's Story: Tradition &amp; Evolution, Synergy,
              Potential, Value and the Future.
            </p>
          </div>
          <div className="btn_wrap" data-aos="fade-up">
            <a
              href="#"
              className="btn_more type2"
              title="브랜드스토리 더보기"
            >
              <span className="sr_only">더보기</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
