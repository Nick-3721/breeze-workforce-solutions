
import React from 'react';
import styles from './Header.module.css';
import Logo from '../../assets/Breeze-Workforce-Solutions-Logo-Full.svg';
import Button from '../ui/Button';
import Nav from './Nav';
import StickyNav from './StickyNav';


export default function Header() {
  return (
    <header className={styles.header}>
      <div className={`${styles.header_wrapper} wrapper`}>
        <div className={styles.header_grid}>

          <div className={styles.logo_container}>
            <a className={styles.logo_link} href="/">
              <img src={Logo} className={styles.breeze_logo} alt="Breeze Workforce Solutions Logo" />
            </a>
          </div>

            <StickyNav />
          {/* <div style={
            {
              flexGrow: 1,
              gap: '1.5rem',
              display: 'grid',
              gridTemplateRows: '1fr 1fr',
              marginTop: '1.5rem',
            }}>
              <Nav />
              <StickyNav />
            </div> */}


          {/* CHECK THIS LINK ADDRESS */}
          <Button text="Request Demo" href="mailto:solutions@breezee.work" newTab={true} showArrow={true} />
        </div>
      </div>
    </header>
  );
}

