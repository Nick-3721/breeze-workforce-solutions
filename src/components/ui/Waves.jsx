import React, { useRef, useEffect } from "react";
import { createNoise3D } from "simplex-noise";

export default function Waves({ offsetTop, offsetBottom }) {
  const canvasRef = useRef(null);
  const noise3D = createNoise3D();

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    // Set initial canvas size
    const setCanvasSize = () => {
      canvas.width = window.innerWidth * window.devicePixelRatio;
      // canvas.height = window.innerHeight * window.devicePixelRatio;
      canvas.height = canvas.offsetHeight;

      ctx.scale(window.devicePixelRatio, window.devicePixelRatio); // Adjust for high-DPI displays
    };
    setCanvasSize();

    const lines = 100; // Number of lines
    let t = 0;

    const draw = () => {
      const width = canvas.width / window.devicePixelRatio;
      const height = canvas.offsetHeight;

      const topOffset = offsetTop || -100; // pushes line above canvas top
      const bottomGap = offsetBottom || 100; // space at bottom
      const lineAreaStart = topOffset;
      const lineAreaEnd = height - bottomGap;
      const usableHeight = lineAreaEnd - lineAreaStart;
      const spacing = usableHeight / lines;

      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.strokeStyle = "rgba(189, 229, 255, 0.20)";
      // ctx.strokeStyle = "rgba(255, 159, 50, 0.25)";
      ctx.lineWidth = 1;

      for (let i = 0; i < lines; i++) {
        ctx.beginPath();
        for (let x = 0; x <= width; x += 1) {
          const yBase = lineAreaStart + spacing * i;
          const noise = noise3D(x / 900, i / 39, t / 780); // adjust for new wave patterns
          const y = yBase + noise * 75; // wave intensity
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }

      t += 1;
      requestAnimationFrame(draw);
    };

    draw();

    // Handle resize
    const handleResize = () => {
      setCanvasSize();
    };
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        zIndex: -1,
        width: "100%",
        height: "100%",
      }}
    />
  );
}

// import React, { useRef, useEffect } from "react";
// import { createNoise2D, createNoise3D, createNoise4D } from "simplex-noise";

// const Waves = () => {
//   const canvasRef = useRef(null);
//   const noise3D = createNoise3D();

//   useEffect(() => {
//     const canvas = canvasRef.current;
//     const ctx = canvas.getContext("2d");
//     let width = (canvas.width = window.innerWidth);
//     let height = (canvas.height = window.innerHeight);

//     const lines = 100; // number of lines
//     const spacing = height / (lines + 2);
//     let t = 0;

//     const draw = () => {
//       ctx.clearRect(0, 0, width, height);
//       ctx.strokeStyle = "rgba(255,255,255,0.2)";
//       ctx.lineWidth = 1;

//       for (let i = 0; i < lines; i++) {
//         ctx.beginPath();
//   for (let x = 0; x <= width; x += 10) {
//           const yBase = spacing * (i + 1);
//           const noise = noise3D(x / 900, i / 25, t / 450);
//           const y = yBase + noise * 90; // wave intensity
//           if (x === 0) ctx.moveTo(x, y);
//           else ctx.lineTo(x, y);
//         }
//         ctx.stroke();
//       }

//       t += 1; // animate over time
//       requestAnimationFrame(draw);
//     };

//     draw();

//     // Handle resize
//     const handleResize = () => {
//       width = canvas.width = window.innerWidth;
//       height = canvas.height = window.innerHeight;
//     };
//     window.addEventListener("resize", handleResize);

//     return () => {
//       window.removeEventListener("resize", handleResize);
//     };
//   }, []);

//   return (
//     <canvas
//       ref={canvasRef}
//       style={{
//         position: "absolute",
//         top: 0,
//         left: 0,
//         zIndex: -1,
//         width: "100%",
//         height: "100%",
//         // background: "#082d35",
//       }}
//     />
//   );
// };

// export default Waves;
