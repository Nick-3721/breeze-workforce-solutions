import { useRef, useEffect, useState } from "react";
import ScrollingLine from "./ScrollingLine";
import styles from "./SideScroller.module.css";
import { line } from "framer-motion/client";

export default function LoopingCarousel() {

  const lineConfigs = [
    {
      string: "Fill more shifts",
      items: [
        { imageChoice: 1, bubbleColour: "yellow" },
        { imageChoice: 2, bubbleColour: "sky_blue" },
        { imageChoice: 1, bubbleColour: "light_yellow" },
        { imageChoice: 2, bubbleColour: "light_blue" },
      ],
    },
    {
      string: "Improve experience",
      items: [
        { imageChoice: 2, bubbleColour: "light_yellow" },
        { imageChoice: 1, bubbleColour: "sky_blue" },
        { imageChoice: 2, bubbleColour: "yellow" },
        { imageChoice: 1, bubbleColour: "light_blue" },
      ],
    },
    {
      string: "Reduce spend",
      items: [
        { imageChoice: 2, bubbleColour: "yellow" },
        { imageChoice: 1, bubbleColour: "sky_blue" },
        { imageChoice: 2, bubbleColour: "light_yellow" },
        { imageChoice: 1, bubbleColour: "light_blue" },
      ],
    },
    {
      string: "Real-time visibility",
      items: [
        { imageChoice: 2, bubbleColour: "light_yellow" },
        { imageChoice: 1, bubbleColour: "sky_blue" },
        { imageChoice: 2, bubbleColour: "yellow" },
        { imageChoice: 1, bubbleColour: "light_blue" },
      ],
    },
    {
      string: "Strengthen compliance",
      items: [
        { imageChoice: 2, bubbleColour: "yellow" },
        { imageChoice: 1, bubbleColour: "sky_blue" },
        { imageChoice: 2, bubbleColour: "yellow" },
        { imageChoice: 1, bubbleColour: "light_blue" },
      ],
    },
  ];

  const velocities = [0.8, 1.2, 0.9, 1.5, 1.1];

  return (
    <div className={styles.carousel_wrapper}>
      {lineConfigs.map((lineConfig, index) => (
        <ScrollingLine
          key={index}
          items={lineConfig.items}
          string={lineConfig.string}
          // velocity={velocities[index % velocities.length]}
          velocity={0.7}
          direction={index % 2 === 0 ? "left" : "right"}
        />
      ))}
    </div>
  );
}

