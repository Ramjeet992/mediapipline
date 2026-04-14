import { FaceLandmarker, FilesetResolver } from "@mediapipe/tasks-vision";


 export async function initFaceLandmarker(faceLandmarker ) {


      const vision = await FilesetResolver.forVisionTasks(
        "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision/wasm"
      );

      faceLandmarker = await FaceLandmarker.createFromOptions(vision, {
        baseOptions: {
          modelAssetPath:
            "https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/1/face_landmarker.task"
        },
        runningMode: "VIDEO",
        numFaces: 1,
        outputFaceBlendshapes: true
      });

      startCamera(faceLandmarker);
    }
   export async function startCamera(faceLandmarker,videoRef) {
     if(!videoRef  || videoRef.current)
      return;
     

      const stream = await navigator.mediaDevices.getUserMedia({
        video: true
      });
     
      videoRef.current.srcObject = stream;

      videoRef.current.onloadeddata = () => {
        detect(faceLandmarker,videoRef);
      };
  };
  
     export async function detect(faceLandmarker,videoRef,setExpression,running) {

      if (!running) return;

      const video = videoRef.current;

      const results = faceLandmarker.detectForVideo(video, Date.now());

      if (results.faceBlendshapes.length > 0) {

        const blendshapes = results.faceBlendshapes[0].categories;

        let smile = 0;
        let mouthOpen = 0;
        let blinkLeft = 0;
        let blinkRight = 0;

        blendshapes.forEach((shape) => {

          if (
            shape.categoryName === "mouthSmileLeft" ||
            shape.categoryName === "mouthSmileRight"
          ) {
            smile = Math.max(smile, shape.score);
          }

          if (shape.categoryName === "jawOpen") {
            mouthOpen = shape.score;
          }

          if (shape.categoryName === "eyeBlinkLeft") {
            blinkLeft = shape.score;
          }

          if (shape.categoryName === "eyeBlinkRight") {
            blinkRight = shape.score;
          }

        });

        if (smile > 0.6) {
          setExpression("😊 Smile");
        } 
        else if (mouthOpen > 0.6) {
          setExpression("😲 Surprise");
        } 
        else if (blinkLeft > 0.01 || blinkRight > 0.01) {
          setExpression("sad");
        } 
        else {
          setExpression("😐 Neutral");
        }

      }

      requestAnimationFrame(() => detect(faceLandmarker));
    }

    export default initFaceLandmarker;
