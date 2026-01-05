import React, { useEffect, useRef, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { Pose } from '@mediapipe/pose'
import { Camera } from '@mediapipe/camera_utils'
import { drawConnectors, drawLandmarks } from '@mediapipe/drawing_utils'
import { POSE_CONNECTIONS } from '@mediapipe/pose'
import { exerciseList } from './exerciseData'

export default function ExerciseSession() {
  const { bolge, seviye } = useParams();
  const navigate = useNavigate();
  const currentExercise = exerciseList[bolge]?.levels[seviye];

  // HTML Referansları
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  
  // Logic Değişkenleri
  const countRef = useRef(0);
  const isUpRef = useRef(false);
  const isFinishedRef = useRef(false); 
  
  // Hafızalar (Sağ/Sol Takibi)
  const neckSidesRef = useRef({ right: false, left: false }); 
  const spineSidesRef = useRef({ right: false, left: false }); 
  
  // State'ler
  const [loading, setLoading] = useState(true);
  const [displayCount, setDisplayCount] = useState(0);
  const [feedback, setFeedback] = useState("Hazırlan...");
  const [showCompleteModal, setShowCompleteModal] = useState(false); 

  // --- MATEMATİK: AÇI HESAPLAMA ---
  const findAngle = (a, b, c) => {
    if(!a || !b || !c) return 0;
    let radians = Math.atan2(c.y - b.y, c.x - b.x) - Math.atan2(a.y - b.y, a.x - b.x);
    let angle = Math.abs(radians * 180.0 / Math.PI);
    if (angle > 180.0) angle = 360 - angle;
    return Math.floor(angle);
  }

  // --- VERİTABANINA KAYDETME ---
  const saveProgressToDb = async () => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      const user = JSON.parse(storedUser);
      try {
        await fetch('http://localhost:5000/api/progress', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            userId: user.id || user._id, 
            bolge: bolge,
            seviye: parseInt(seviye)
          }),
        });
        console.log("✅ Egzersiz veritabanına kaydedildi.");
      } catch (error) {
        console.error("❌ Kayıt hatası:", error);
      }
    }
  };

  // --- Egzersiz Bittiğinde ---
  const handleFinish = () => {
    if (isFinishedRef.current) return; 
    isFinishedRef.current = true;
    setShowCompleteModal(true);
    localStorage.setItem(`completed_${bolge}_${seviye}`, 'true');
    saveProgressToDb();
  };

  // --- BEYİN: HAREKET KONTROLÜ ---
  const checkExercise = (landmarks) => {
    if (!currentExercise || isFinishedRef.current) return;
    
    const target = currentExercise.target;
    
    // Temel Noktalar
    const nose = landmarks[0];
    const rightShoulder = landmarks[12];
    const lShoulder = landmarks[11];
    const rightHip = landmarks[24];
    const rightKnee = landmarks[26];
    const rightAnkle = landmarks[28];

    // 1. KOL HAREKETLERİ
    if (target.includes("arm")) {
      const rHip = landmarks[24];
      const rElbow = landmarks[14];
      const angleR = findAngle(rHip, rightShoulder, rElbow);

      const lHip = landmarks[23];
      const lElbow = landmarks[13];
      const angleL = findAngle(lHip, lShoulder, lElbow);

      const hedefAci = currentExercise.angle || 90;
      const threshold = hedefAci - 15; 

      if (angleR > threshold && angleL > threshold) {
        setFeedback("🔥 Harika! İndir...");
        if (!isUpRef.current) isUpRef.current = true;
      } 
      else if (angleR < 30 && angleL < 30 && isUpRef.current) {
        countRef.current += 1;
        isUpRef.current = false;
        setFeedback("İndir ve Tekrarla");
      } 
      else if ((angleR > threshold && angleL < threshold) || (angleR < threshold && angleL > threshold)) {
        setFeedback("⚠️ İki kolu da kaldır!");
      }
      else {
        setFeedback("Kolları Kaldır ⬆️");
      }
    }

    // 2. SQUAT
    else if (target.includes("squat")) {
      const angle = findAngle(rightHip, rightKnee, rightAnkle);
      if (angle < 130) {
         setFeedback("Çok iyi, kalk şimdi!");
         if (!isUpRef.current) isUpRef.current = true;
      } else if (angle > 160 && isUpRef.current) {
         countRef.current += 1;
         isUpRef.current = false;
         setFeedback("Tekrar Çömel");
      } else {
         setFeedback("Çömel ⬇️");
      }
    }

    // 3. AYAK BİLEĞİ (Calf Raise)
    else if (target === "calf_raise") {
         const rKnee = landmarks[26];
         const rAnkle = landmarks[28];
         const rFoot = landmarks[32];
         const angleR = findAngle(rKnee, rAnkle, rFoot);

         const lKnee = landmarks[25];
         const lAnkle = landmarks[27];
         const lFoot = landmarks[31];
         const angleL = findAngle(lKnee, lAnkle, lFoot);

         const upThreshold = 125;   
         const downThreshold = 115; 

         if (angleR > upThreshold && angleL > upThreshold) {
             setFeedback("🔥 İkisi de Harika! İn...");
             if (!isUpRef.current) isUpRef.current = true; 
         } 
         else if (angleR < downThreshold && angleL < downThreshold && isUpRef.current) {
             countRef.current += 1; 
             isUpRef.current = false;
             setFeedback("Tekrar Yüksel ⬆️");
         } 
         else if ((angleR > upThreshold && angleL < upThreshold) || (angleR < upThreshold && angleL > upThreshold)) {
             setFeedback("⚠️ İki topuğu da kaldır!");
         }
         else {
             setFeedback("Parmak Ucuna Yüksel");
         }
    }

    // 4. BOYUN (MERKEZ HİZALAMA)
    else if (target.includes("neck")) {
        if (target.includes("side")) {
            const distRight = Math.abs(nose.x - rightShoulder.x);
            const distLeft = Math.abs(nose.x - lShoulder.x);
            
            const centerX = (rightShoulder.x + lShoulder.x) / 2;
            const noseOffset = Math.abs(nose.x - centerX);

            const limit = target.includes("full") ? 0.10 : 0.15;

            if (distRight < limit && distLeft > limit) neckSidesRef.current.right = true;
            if (distLeft < limit && distRight > limit) neckSidesRef.current.left = true;

            const isRightDone = neckSidesRef.current.right;
            const isLeftDone = neckSidesRef.current.left;

            if (isRightDone && isLeftDone && noseOffset < 0.05) {
                 countRef.current += 1;
                 neckSidesRef.current = { right: false, left: false }; 
                 setFeedback("Harika! Tekrarla 👏");
            } 
            else if (!isRightDone && !isLeftDone) setFeedback("Sağa veya Sola Eğil");
            else if (isRightDone && !isLeftDone) setFeedback("Şimdi Sola Eğil ⬅️");
            else if (!isRightDone && isLeftDone) setFeedback("Şimdi Sağa Eğil ➡️");
            else if (isRightDone && isLeftDone) setFeedback("Başını Düzelt (Ortaya)");
        }
        else if (target.includes("flexion")) {
            const verticalDist = Math.abs(nose.y - rightShoulder.y);
            if (verticalDist < 0.18) {
                setFeedback("Çene Göğüste, Bekle...");
                if (!isUpRef.current) isUpRef.current = true;
            }
            else if (verticalDist > 0.25 && isUpRef.current) {
                countRef.current += 1;
                isUpRef.current = false;
                setFeedback("Tekrar Eğil");
            } else {
                setFeedback("Başını Öne Eğ ⬇️");
            }
        }
    }

    // 5. BEL VE OMURGA (ESNETİLMİŞ DİK DURUŞ AYARI)
    else if (target.includes("spine")) {
        const rHip = landmarks[24];
        const lHip = landmarks[23];

        const distRight = Math.abs(rightShoulder.y - rHip.y);
        const distLeft = Math.abs(lShoulder.y - lHip.y);

        let limit = 0.35; 
        if (currentExercise?.level === 2) limit = 0.30;
        if (currentExercise?.level === 3) limit = 0.25;

        // 1. SAĞA EĞİLME
        if (distRight < limit && distLeft > limit) {
            spineSidesRef.current.right = true;
        }

        // 2. SOLA EĞİLME
        if (distLeft < limit && distRight > limit) {
            spineSidesRef.current.left = true;
        }

        const isRightDone = spineSidesRef.current.right;
        const isLeftDone = spineSidesRef.current.left;

        if (isRightDone && isLeftDone && distRight > 0.30 && distLeft > 0.30) {
             countRef.current += 1;
             spineSidesRef.current = { right: false, left: false }; 
             setFeedback("Süper! Tekrarla 💪");
        } 
        else if (!isRightDone && !isLeftDone) setFeedback("Yanlara Doğru Eğil");
        else if (isRightDone && !isLeftDone) setFeedback("Şimdi Diğer Tarafa ⬅️");
        else if (!isRightDone && isLeftDone) setFeedback("Şimdi Diğer Tarafa ➡️");
        else if (isRightDone && isLeftDone) setFeedback("Doğrul ve Dik Dur ");
    }

    // Test Fallback
    else {
        if(Math.random() > 0.98) countRef.current += 1; 
        setFeedback("Hareket Algılanıyor...");
    }

    setDisplayCount(countRef.current);

    if (countRef.current >= (currentExercise.count || 10)) {
        handleFinish();
    }
  };

  useEffect(() => {
    const pose = new Pose({
      locateFile: (file) => `https://cdn.jsdelivr.net/npm/@mediapipe/pose/${file}`
    });

    pose.setOptions({
      modelComplexity: 1,
      smoothLandmarks: true,
      minDetectionConfidence: 0.5,
      minTrackingConfidence: 0.5
    });

    pose.onResults((results) => {
      setLoading(false);
      if (!canvasRef.current || !videoRef.current) return;

      const canvas = canvasRef.current;
      const ctx = canvas.getContext('2d');
      canvas.width = videoRef.current.videoWidth;
      canvas.height = videoRef.current.videoHeight;

      ctx.save();
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      ctx.drawImage(results.image, 0, 0, canvas.width, canvas.height);

      if (results.poseLandmarks) {
        drawConnectors(ctx, results.poseLandmarks, POSE_CONNECTIONS, { color: '#00FF00', lineWidth: 4 });
        drawLandmarks(ctx, results.poseLandmarks, { color: '#FF0000', lineWidth: 2, radius: 5 });
        checkExercise(results.poseLandmarks);
      }
      ctx.restore();
    });

    if (videoRef.current) {
      const camera = new Camera(videoRef.current, {
        onFrame: async () => {
          await pose.send({ image: videoRef.current });
        },
        width: 640,
        height: 480
      });
      camera.start();
    }
  }, [bolge, seviye]);

  return (
    <div style={{ padding: '20px', height: '100%', display: 'flex', flexDirection: 'column', position: 'relative' }}>
      
      {showCompleteModal && (
        <div style={{
          position: 'absolute', top: 0, left: 0, width: '100%', height: '100%',
          background: 'rgba(0,0,0,0.85)', zIndex: 999,
          display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
          color: 'white', borderRadius: '15px'
        }}>
          <h1 style={{ fontSize: '3rem', color: '#4DB6AC', marginBottom: '20px' }}>🎉 Tebrikler!</h1>
          <p style={{ fontSize: '1.5rem' }}>{seviye}. Seviye Egzersizi Tamamlandı.</p>
          <div style={{ display: 'flex', gap: '20px', marginTop: '30px' }}>
            <button 
                onClick={() => navigate(`/dashboard/egzersiz/${bolge}`)}
                style={{ padding: '15px 30px', fontSize: '18px', cursor: 'pointer', background: '#009688', color: 'white', border: 'none', borderRadius: '10px' }}
            >
                Listeye Dön
            </button>
            <button 
                onClick={() => navigate('/dashboard')}
                style={{ padding: '15px 30px', fontSize: '18px', cursor: 'pointer', background: 'transparent', border: '2px solid white', color: 'white', borderRadius: '10px' }}
            >
                Ana Menü
            </button>
          </div>
        </div>
      )}

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <div>
          <h2 style={{ color: '#00695C', margin: 0 }}>{currentExercise?.header}</h2>
          <small style={{ color: '#666' }}>Hedef: {currentExercise?.count} Tekrar</small>
        </div>
        <div style={{ textAlign:'center', background: '#E0F2F1', color: '#004D40', padding: '10px 30px', borderRadius: '10px', fontSize:'24px', fontWeight:'bold' }}>
           {displayCount} / {currentExercise?.count}
        </div>
      </div>

      <div style={{ display: 'flex', gap: '20px', flex: 1 }}>
        {/* --- VİDEO ALANI  --- */}
         <div style={{ flex: 1, background: '#000', borderRadius: '15px', overflow: 'hidden', display:'flex', alignItems:'center', justifyContent:'center', position:'relative' }}>
  
         {/* Dinamik Video Yolu: /bolgeadi_seviye.mp4 */}
         <video 
         key={`${bolge}-${seviye}`} // Key değişirse video sıfırlanır
         src={`/videos/${bolge}_${seviye}.mp4`} 
         controls 
         loop 
         muted 
         autoPlay
         style={{ width: '100%', height: '100%', objectFit: 'contain' }}
        >
         Tarayıcınız video oynatmayı desteklemiyor.
         
        </video>

      </div>
        <div style={{ flex: 1, background: '#222', borderRadius: '15px', border: '4px solid #00695C', position: 'relative', overflow: 'hidden', display:'flex', alignItems:'center', justifyContent:'center' }}>
          {loading && <div style={{position:'absolute', color:'white', zIndex:10}}>Yapay Zeka Yükleniyor...</div>}
          <video ref={videoRef} style={{ display: 'none' }}></video>
          <canvas ref={canvasRef} style={{ width: '100%', height: '100%', objectFit: 'contain', transform: 'scaleX(-1)' }}></canvas>
          <div style={{
            position: 'absolute',
            bottom: '20px',
            left: '50%',
            transform: 'translateX(-50%)',
            background: 'rgba(255, 255, 255, 0.9)',
            padding: '10px 30px',
            borderRadius: '30px',
            fontSize: '20px',
            fontWeight: 'bold',
            color: '#00796B',
            boxShadow: '0 4px 10px rgba(0,0,0,0.3)',
            whiteSpace: 'nowrap'
          }}>
            {feedback}
          </div>
          <div style={{ position: 'absolute', top: '15px', right: '15px', background: 'red', color: 'white', padding: '5px 10px', borderRadius: '5px', fontSize:'12px', fontWeight:'bold' }}>
            ⚫ CANLI
          </div>
        </div>
      </div>
    </div>
  )
}