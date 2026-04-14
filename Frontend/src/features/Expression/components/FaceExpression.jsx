import { useEffect, useRef, useState } from "react";
import { initFaceLandmarker } from "../utils/util";
const FaceExpression = () => {

const videoRef = useRef(null);
const faceLandmarkerRef = useRef(null);
const runningRef = useRef(true);
const [expression,] = useState("Detecting...");

useEffect(() => {
    
  
  const loadModel = async () => {
    faceLandmarkerRef.current = await
     initFaceLandmarker(); // util function
  };

  loadModel();

  return () => {
    runningRef.current = false;
  };
}, []);
 

  return (
    <div style={{ textAlign: "center", marginTop: "40px" }}>
      <h2>Face Expression Detection</h2>

      <video
        ref={videoRef}
        autoPlay
        playsInline
        width="400"
      />

      <h1>{expression}</h1>
    </div>
  );
};

export default FaceExpression;