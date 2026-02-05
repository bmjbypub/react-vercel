import { useState, useEffect } from 'react';
import popup1 from '../assets/images/common/floating_popup1.png';
import popup2 from '../assets/images/common/floating_popup2.png';

export default function FloatingPopup() {
  const [isOpen, setIsOpen] = useState(true);
  const [reachEnd, setReachEnd] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const windowHeight = window.innerHeight;
      const footer = document.querySelector('.footer');
      if (footer) {
        const footerTop = footer.getBoundingClientRect().top + window.scrollY;
        if (windowHeight + window.scrollY >= footerTop) {
          setReachEnd(true);
        } else {
          setReachEnd(false);
        }
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const classes = [
    'fixed_floating',
    isOpen ? 'open' : '',
    reachEnd ? 'reach_end' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={classes}>
      <button
        type="button"
        className="btn_open"
        tabIndex={isOpen ? -1 : 0}
        onClick={() => setIsOpen(true)}
        onKeyDown={(e) => {
          if (e.key === 'Enter') {
            e.preventDefault();
            setIsOpen(true);
          }
        }}
      >
        <span className="sr_only">팝업 열기</span>
      </button>
      <div className="img_wrap">
        <div className="img_box">
          <a href="#">
            <img src={popup1} alt="" />
          </a>
        </div>
        <div className="img_box">
          <a href="#">
            <img src={popup2} alt="" />
          </a>
        </div>
        <button
          type="button"
          className="btn_close"
          onClick={() => setIsOpen(false)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              setIsOpen(false);
            }
          }}
        >
          <span className="sr_only">팝업 닫기</span>
        </button>
      </div>
    </div>
  );
}
