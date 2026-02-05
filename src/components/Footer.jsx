export default function Footer() {
  return (
    <footer id="footer" className="footer">
      <div className="inner">
        <div className="f_cont">
          <div className="f_wrap">
            <div className="f_logo">
              <a href="#">
                <i className="ico">
                  <span className="sr_only">오뚜기</span>
                </i>
              </a>
            </div>
            <ul className="f_toggle">
              <li>
                <a href="#">Privacy Policy</a>
              </li>
              <li>
                <a href="#">Customer Service</a>
              </li>
              <li>
                <a href="#">Business Places</a>
              </li>
              <li>
                <a href="#" className="ico_arw">
                  Otoki mall(kor)
                </a>
              </li>
            </ul>
            <div className="pos_right">
              <div className="f_number">
                <dl>
                  <dt>Ramen Customer Center</dt>
                  <dd>080-088-1212</dd>
                </dl>
                <span className="txt">(Weekdays Only 08:30~17:00)</span>
              </div>
              <p className="copyright">
                &copy; OTOKI CORP. ALL RIGHTS RESERVED
              </p>
            </div>
          </div>
        </div>
        <p className="copyright_m">
          &copy; OTOKI CORP. ALL RIGHTS RESERVED
        </p>
      </div>
    </footer>
  );
}
