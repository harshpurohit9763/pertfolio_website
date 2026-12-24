// src/components/mobile/ProfileMobile.js
import React from 'react';
import profileImage from '../../assets/profile.webp';
import styles from './ProfileMobile.module.css';
import { BUILD_ITEMS, HERO_BIO } from '../../data/profile';
import useTypewriter from '../../hooks/useTypewriter';

function ProfileMobile() {
  const typedText = useTypewriter(BUILD_ITEMS);

  return (
    <div className={styles.hero}>
      <div className={styles.portraitFrame}>
        <img src={profileImage} alt="Harsh Purohit" width="720" height="893" className={styles.portrait} />
      </div>

      <span className={styles.status}>
        <span className={styles.statusDot} />
        Open to new roles
      </span>

      <h1 className={styles.headline}>
        Hey, I'm Harsh.
        <br />
        I build <span className={styles.accent}>{typedText}</span>
        <span className={styles.cursor} aria-hidden="true">_</span>
      </h1>

      <p className={styles.bio}>
        {HERO_BIO}
      </p>
    </div>
  );
}

export default ProfileMobile;
