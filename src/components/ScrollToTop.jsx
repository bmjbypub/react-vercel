import { useState, useEffect } from 'react';

export default function ScrollToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 500);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="fixed_area">
      <a
        href="#"
        className={`btn_top ${visible ? 'on' : ''}`}
        onClick={scrollToTop}
      >
        <span className="sr_only">상단으로 이동하기</span>
      </a>
    </div>
  );
}
