import ScrollingLine from "./ScrollingLine";
import styles from "./SideScroller.module.css";

export default function SideScroller() {

  const lineConfigs = [
    {
      string: "Fill more shifts",
      items: [
        { imageChoice: 1, bubbleColour: "yellow" },
        { imageChoice: 2, bubbleColour: "sky_blue" },
        { imageChoice: 2, bubbleColour: "light_yellow" },
        { imageChoice: 4, bubbleColour: "light_blue" },
      ],
    },
    {
      string: "Improve experience",
      items: [
        { imageChoice: 5, bubbleColour: "light_yellow" },
        { imageChoice: 6, bubbleColour: "sky_blue" },
        { imageChoice: 7, bubbleColour: "yellow" },
        { imageChoice: 8, bubbleColour: "light_blue" },
      ],
    },
    {
      string: "Reduce spend",
      items: [
        { imageChoice: 9, bubbleColour: "yellow" },
        { imageChoice: 4, bubbleColour: "sky_blue" },
        { imageChoice: 2, bubbleColour: "light_yellow" },
        { imageChoice: 5, bubbleColour: "light_blue" },
      ],
    },
    {
      string: "Real-time visibility",
      items: [
        { imageChoice: 8, bubbleColour: "light_yellow" },
        { imageChoice: 3, bubbleColour: "sky_blue" },
        { imageChoice: 6, bubbleColour: "yellow" },
        { imageChoice: 5, bubbleColour: "light_blue" },
      ],
    },
    {
      string: "Strengthen compliance",
      items: [
        { imageChoice: 7, bubbleColour: "yellow" },
        { imageChoice: 9, bubbleColour: "sky_blue" },
        { imageChoice: 2, bubbleColour: "yellow" },
        { imageChoice: 1, bubbleColour: "light_blue" },
      ],
    },
  ];

  const velocities = [1, 0.8, 0.7, 1.2, 0.6];

  return (
    <div className={styles.carousel_wrapper}>
      {lineConfigs.map((lineConfig, index) => (
        <ScrollingLine
          key={index}
          index={index}
          items={lineConfig.items}
          string={lineConfig.string}
          velocity={velocities[index % velocities.length] * 2}
          direction={index % 2 === 0 ? "left" : "right"}
        />
      ))}
    </div>
  );
}
