import { useState, useEffect, useRef } from 'react';
import logoSvg from '../assets/images/common/logo.svg';
import logoWhSvg from '../assets/images/common/logo_wh.svg';

const menuItems = [
  {
    label: 'Company',
    subMenu: ['Overview', 'About Us', 'Business Places'],
  },
  {
    label: 'ESG',
    subMenu: ['Overview', 'Report'],
  },
  {
    label: 'Products',
    subMenu: ['Brands', 'Products'],
  },
  {
    label: 'PR',
    subMenu: ['SNS', 'AD', 'Character', 'rolypoly'],
  },
  {
    label: 'Contact Us',
    subMenu: ['Contact Us'],
  },
];

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isHeaderOver, setIsHeaderOver] = useState(false);
  const [isLangOpen, setIsLangOpen] = useState(false);
  const [activeSubMenu, setActiveSubMenu] = useState(null);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 1024);
  const headerRef = useRef(null);
  const timerRef = useRef(null);

  useEffect(() => {
    const handleResize = () => {
      const mobile = window.innerWidth < 1024;
      setIsMobile(mobile);
      if (!mobile) {
        setIsMenuOpen(false);
        setActiveSubMenu(null);
        document.body.classList.remove('layer_activated');
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleMenuToggle = () => {
    window.scrollTo(0, 0);
    const next = !isMenuOpen;
    setIsMenuOpen(next);
    setActiveSubMenu(null);
    if (next) {
      document.body.classList.add('layer_activated');
    } else {
      document.body.classList.remove('layer_activated');
    }
  };

  const handleMouseEnterNav = () => {
    if (!isMobile) {
      timerRef.current = setTimeout(() => setIsHeaderOver(true), 200);
    }
  };

  const handleMouseLeaveHeader = () => {
    if (!isMobile) {
      setIsHeaderOver(false);
      clearTimeout(timerRef.current);
    }
  };

  const handleMobileSubMenu = (index, e) => {
    if (isMobile && isMenuOpen) {
      e.preventDefault();
      setActiveSubMenu(activeSubMenu === index ? null : index);
    }
  };

  const handleBack = () => {
    setActiveSubMenu(null);
  };

  const handleLangToggle = () => {
    setIsLangOpen(!isLangOpen);
  };

  const headerClasses = [
    'header',
    'abs_header',
    'col_white',
    isHeaderOver ? 'header_over' : '',
    isMenuOpen ? 'bg_white' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <header
      id="header"
      className={headerClasses}
      ref={headerRef}
      onMouseLeave={handleMouseLeaveHeader}
    >
      <div className="inner">
        <div className="h_wrap">
          <h1
            className="logo"
            style={{
              display:
                isMobile && activeSubMenu !== null ? 'none' : undefined,
            }}
          >
            <a href="#">
              <i className="ico">
                <span className="sr_only">오뚜기</span>
              </i>
            </a>
          </h1>
          {isMobile && activeSubMenu !== null && (
            <a
              href="#"
              className="btn_back"
              style={{ display: 'block' }}
              onClick={(e) => {
                e.preventDefault();
                handleBack();
              }}
            >
              이전메뉴
            </a>
          )}
          <a
            href="#"
            className={`btn_dropdown ${isMenuOpen ? 'active' : ''}`}
            onClick={(e) => {
              e.preventDefault();
              handleMenuToggle();
            }}
          >
            {isMenuOpen ? '닫기' : '전체메뉴'}
          </a>
          <nav id="nav" className="nav">
            <ul className={`navbar ${isMenuOpen ? 'active' : ''}`}>
              {menuItems.map((item, i) => (
                <li className="menu_item" key={i}>
                  <a
                    href="#"
                    onMouseEnter={handleMouseEnterNav}
                    onClick={(e) => handleMobileSubMenu(i, e)}
                  >
                    <span>{item.label}</span>
                  </a>
                  <ul
                    className={`sub_menu ${
                      isMobile && activeSubMenu === i ? 'active' : ''
                    }`}
                    style={
                      !isMobile && isHeaderOver
                        ? { display: 'block' }
                        : undefined
                    }
                  >
                    {item.subMenu.map((sub, j) => (
                      <li className="menu_item" key={j}>
                        <a href="#">{sub}</a>
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
              <li className="menu_item sitemap">
                <a href="#" className="btn_menu">
                  <span className="sr_only">사이트맵으로 이동</span>
                </a>
              </li>
              <li className="util mo">
                <ul>
                  <li>
                    <a href="#" className="link">
                      Otoki Mall
                    </a>
                  </li>
                </ul>
              </li>
            </ul>
          </nav>
          <div
            className="lang"
            style={{
              display:
                isMobile && activeSubMenu !== null ? 'none' : undefined,
            }}
          >
            <a
              href="#"
              data-toggle="dropdown"
              aria-haspopup="true"
              aria-expanded={isLangOpen}
              className={`btn_lang ${isLangOpen ? 'active' : ''}`}
              onClick={(e) => {
                e.preventDefault();
                handleLangToggle();
              }}
            >
              EN
            </a>
            <div
              id="dropLang"
              className="lang_menu"
              style={{ display: isLangOpen ? 'block' : 'none' }}
            >
              <ul>
                <li>
                  <a href="#" target="_blank" title="새창열림">
                    KR
                  </a>
                </li>
                <li className="active">
                  <a href="#" target="_blank" title="새창열림">
                    EN
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="util pc">
            <ul>
              <li>
                <a href="#" target="_blank" className="link" title="새창열림">
                  Otoki mall
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </header>
  );
}
