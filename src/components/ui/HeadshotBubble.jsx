import React from "react";
import styles from "./HeadshotBubble.module.css";

const images = import.meta.glob('../../assets/images/headshots/*.jpg', { eager: true, query: '?url', import: 'default' });

const headshotImages = Object.fromEntries(
  Object.entries(images).map(([path, url]) => {
    const match = path.match(/headshot-(\d+)\.jpg$/);
    return match ? [parseInt(match[1], 10), url] : [];
  }).filter(Boolean)
);

export default function HeadshotBubble({ string, imageChoice, bubbleColour }) {
  return (
    <div className={styles.container}>
      <div className={`${styles.headshot_circle} ${styles[`${bubbleColour}_image`]}`}>
        <img 
          src={headshotImages[imageChoice] || headshotImages[1]} 
          alt="Headshot of healthcare professional in a clinical hospital setting"
          className={styles.headshot_image}
        />
      </div>
      <div className={`${styles.headshot_bubble} ${styles[bubbleColour]}`}>
        <p className={styles.bubble_text}>{string}</p>
      </div>
    </div>
  );
}
