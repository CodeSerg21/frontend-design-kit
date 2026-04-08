// DetailNavbar
// Source: https://detail.dev/
// Category: navbars
// Auto-extracted from production site

export function DetailNavbar() {
  return (
  <header className="framer-1bx5i65">
    <div className="framer-1ovtnuu">
      <div className="framer-7qyr8e">
        <div className="framer-65cfo5">
          <div className="framer-1yzw83g" style={{"transform":"none"}}>
            <h1 className="framer-text framer-styles-preset-pyz1b0" style={{"-FramerTextColor":"var(--token-dde348de-79ae-4993-b9aa-c61d404d6674, rgb(255, 255, 255))"}}>Your codebase is full of bugs.</h1>
          </div>
          <div className="framer-1w6u9a7" style={{"transform":"none"}}>
            <h3 className="framer-text framer-styles-preset-whcvqu" style={{"-FramerTextColor":"var(--token-fc6564cf-8893-4c22-abbd-7f7f7f8f9999, rgb(254, 254, 254))"}}>Let us show you.</h3>
          </div>
        </div>
        <div className="framer-9o5stu" style={{"transform":"none"}}>
          <p className="framer-text framer-styles-preset-14b0s1j" style={{"-FramerTextColor":"var(--token-dde348de-79ae-4993-b9aa-c61d404d6674, rgb(255, 255, 255))"}} dir="auto">Detail scans your codebase to find serious bugs. We exercise your code to find thousands of reproducible bugs. We pick the top 1% you're most likely to care about and send them to you.</p>
        </div>
        <div className="framer-1xxk8u4">
          <div className="ssr-variant">
            <div className="framer-14m46te-container">
              <a className="framer-5zmNX framer-buxJW framer-11flo6p framer-v-1n2ntdi framer-dvimdf" style={{"-BorderBottomWidth":"1px","-BorderColor":"var(--token-dde348de-79ae-4993-b9aa-c61d404d6674, rgb(255, 255, 255))","-BorderLeftWidth":"1px","-BorderRightWidth":"1px","-BorderStyle":"solid","-BorderTopWidth":"1px","backgroundColor":"var(--token-dde348de-79ae-4993-b9aa-c61d404d6674, rgb(255, 255, 255))","height":"100%"}} href="http://app.detail.dev" target="_blank" rel="noopener" tabIndex="0">
                <div className="framer-115wg8z-container">
                </div>
                <div className="framer-1sylgk5" style={{"-BorderBottomWidth":"1px","-BorderColor":"var(--token-dde348de-79ae-4993-b9aa-c61d404d6674, rgb(255, 255, 255))","-BorderLeftWidth":"1px","-BorderRightWidth":"1px","-BorderStyle":"solid","-BorderTopWidth":"1px"}}>
                </div>
              </a>
            </div>
          </div>
          <div className="ssr-variant">
            <div className="framer-30ptbw-container">
              <a className="framer-n52ss framer-buxJW framer-epooe framer-v-11hnopa framer-19dg73t" style={{"-BorderBottomWidth":"1px","-BorderColor":"var(--token-dde348de-79ae-4993-b9aa-c61d404d6674, rgb(255, 255, 255))","-BorderLeftWidth":"1px","-BorderRightWidth":"1px","-BorderStyle":"solid","-BorderTopWidth":"1px","backgroundColor":"rgba(255, 255, 255, 0)","height":"100%"}} href="https://calendly.com/dan-robinson/detail-overview" target="_blank" rel="noopener" tabIndex="0">
                <div className="framer-vzpzmb" style={{"-FramerParagraphSpacing":"0px","-ExtractedR6o4lv":"var(--token-dde348de-79ae-4993-b9aa-c61d404d6674, rgb(255, 255, 255))","transform":"none"}}>
                </div>
                <div className="framer-3YzxO framer-1cm0xqy" style={{"--1292a0e":"var(--token-dde348de-79ae-4993-b9aa-c61d404d6674, rgb(255, 255, 255))"}}>
                </div>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div className="framer-1gpfpds-container">
      <iframe style={{"width":"100%","height":"100%","border":"none"}} srcdoc="
<html>
    <head>
        <style>
            html, body {
                margin: 0;
                padding: 0;
            }

            body {
                display: flex;
                justify-content: center;
                align-items: center;
            }

            :root {
                -webkit-font-smoothing: antialiased;
                -moz-osx-font-smoothing: grayscale;
            }

            * {
                box-sizing: border-box;
                -webkit-font-smoothing: inherit;
            }

            h1, h2, h3, h4, h5, h6, p, figure {
                margin: 0;
            }

            body, input, textarea, select, button {
                font-size: 12px;
                font-family: sans-serif;
            }
        </style>
    </head>
    <body>
        <!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Shave Sort Visualization</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { 
      background: #000; 
      overflow: hidden; 
      width: 100vw; 
      height: 100vh;
    }
    canvas { 
      display: block; 
      width: 100%; 
      height: 100%; 
    }
  </style>
</head>
<body>
  <canvas id="canvas"></canvas>
  <script>
    const CONFIG = {
      arraySize: 1000,
      speed: 0,
      inverted: false,
      loopAnimation: true,
      loopDelay: 2000,
      noise: 1,
      glitch: true,
      glitchIntensity: 80,
      holeFrequency: 10,
      greenSpeed: 50
    };

    const COLORS = {
      normal: { bg: '#000000', bar: '#FFFFFF', active: '#FF1809', complete: '#00FF00' },
      inverted: { bg: '#FFFFFF', bar: '#000000', active: '#2BF8F8', complete: '#00FF00' }
    };

    const canvas = document.getElementById('canvas');
    const ctx = canvas.getContext('2d', { alpha: false });
    
    let array = [];
    let isRunning = false;
    let currentScanIndex = -1;
    let baseWindowSize = 50;
    let scanComplete = false;
    let completeScanIndex = -1;
    let glitchOffset = 0;
    let glitchWindowSize = 0;
    let glitchActive = false;
    let framesSinceLastGlitch = 0;
    let currentWindowSize = 0;
    let holeStart = -1;
    let holeSize = 0;
    const glitchInterval = Math.floor(50 - (CONFIG.glitchIntensity / 100) * 35);

    function resize() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      ctx.imageSmoothingEnabled = false;
      draw();
    }

    function generateArray() {
      array = Array.from({ length: CONFIG.arraySize }, (_, i) => i + 1);
      const noisePercent = (CONFIG.noise / 100) * 0.5;
      const maxSwapDist = Math.max(1, Math.floor(CONFIG.arraySize * noisePercent));
      for (let i = array.length - 1; i > 0; i--) {
        const minJ = Math.max(0, i - maxSwapDist);
        const j = Math.floor(Math.random() * (i - minJ + 1)) + minJ;
        [array[i], array[j]] = [array[j], array[i]];
      }
      baseWindowSize = Math.max(10, Math.min(100, Math.floor(CONFIG.arraySize * 0.01)));
      currentScanIndex = -1;
      completeScanIndex = -1;
      scanComplete = false;
      glitchActive = false;
      framesSinceLastGlitch = 0;
      currentWindowSize = 0;
    }

    function draw() {
      const colors = CONFIG.inverted ? COLORS.inverted : COLORS.normal;
      ctx.fillStyle = colors.bg;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      const totalWidth = Math.floor(canvas.width);
      const maxValue = array.length;
      const maxHeight = canvas.height;

      for (let i = 0; i < array.length; i++) {
        const x = Math.floor((i / array.length) * totalWidth);
        const nextX = Math.floor(((i + 1) / array.length) * totalWidth);
        const barWidth = nextX - x + 1;
        const barHeight = Math.floor((array[i] / maxValue) * maxHeight);
        const y = maxHeight - barHeight;

        let color = colors.bar;
        
        if (scanComplete) {
          if (i <= completeScanIndex) {
            color = colors.complete;
          }
        } else {
          // Glitch band (separate small band to the left)
          if (glitchActive && i >= glitchOffset && i < glitchOffset + glitchWindowSize) {
            color = colors.active;
          }
          // Main band (size set per-frame in main loop)
          if (currentScanIndex >= 0 && i >= currentScanIndex && i < currentScanIndex + currentWindowSize) {
            // Check if this bar is in the hole
            const holeAbsStart = currentScanIndex + holeStart;
            if (holeStart < 0 || i < holeAbsStart || i >= holeAbsStart + holeSize) {
              color = colors.active;
            }
          }
        }

        ctx.fillStyle = color;
        ctx.fillRect(x, y, barWidth, barHeight);
      }
    }

    function sleep(ms) {
      return new Promise(resolve => setTimeout(resolve, ms));
    }

    async function startSort() {
      if (isRunning) return;
      isRunning = true;

      const n = array.length;
      let i = 0;
      const updateFreq = Math.max(1, Math.floor(n / 500));

      while (i < n && isRunning) {
        if (CONFIG.glitch && i > baseWindowSize && framesSinceLastGlitch >= glitchInterval) {
          // Glitch band size (1-8 rows)
          const glitchBandSize = 1 + Math.floor(Math.random() * 8);
          
          // Glitch band appears close to main band (1-8 rows to the left)
          const gapFromMain = 1 + Math.floor(Math.random() * 8);
          const glitchPos = Math.max(0, i - gapFromMain - glitchBandSize);
          
          glitchActive = true;
          glitchOffset = glitchPos;
          glitchWindowSize = glitchBandSize;
          
          // Shrink main band during glitch (matching React component)
          currentWindowSize = Math.max(1, Math.floor(baseWindowSize * (0.8 + Math.random() * 0.2)) - glitchBandSize);
          
          currentScanIndex = i;
          draw();
          await new Promise(resolve => requestAnimationFrame(resolve));
          await new Promise(resolve => requestAnimationFrame(resolve));
          
          glitchActive = false;
          framesSinceLastGlitch = 0;
        } else {
          // Normal window with jitter (75-125% of base)
          currentWindowSize = Math.floor(baseWindowSize * (0.75 + Math.random() * 0.5));
          currentScanIndex = i;
          
          // Secondary glitch: sometimes punch a hole in the main band
          if (CONFIG.glitch && Math.random() < CONFIG.holeFrequency / 100) {
            holeSize = 1 + Math.floor(Math.random() * 5);
            holeStart = Math.floor(Math.random() * (currentWindowSize - holeSize));
          } else {
            holeStart = -1;
            holeSize = 0;
          }
        }

        framesSinceLastGlitch++;
        
        if (i % updateFreq === 0) {
          draw();
        }

        const targetValue = i + 1;
        if (array[i] !== targetValue) {
          let foundIdx = -1;
          for (let j = i + 1; j < n; j++) {
            if (array[j] === targetValue) {
              foundIdx = j;
              break;
            }
          }
          if (foundIdx !== -1) {
            [array[i], array[foundIdx]] = [array[foundIdx], array[i]];
          }
        }

        const delay = Math.max(0, (100 - CONFIG.speed) * 0.5);
        if (delay > 0 && i % Math.max(1, Math.floor(n / 200)) === 0) {
          await sleep(delay);
        } else if (i % Math.max(1, Math.floor(n / 100)) === 0) {
          await new Promise(resolve => requestAnimationFrame(resolve));
        }

        i++;
      }

      if (isRunning) {
        scanComplete = true;
        currentScanIndex = -1;
        
        const barsPerFrame = Math.max(1, Math.floor(n / (110 - CONFIG.greenSpeed)));
        for (let i = 0; i < n; i += barsPerFrame) {
          completeScanIndex = Math.min(i + barsPerFrame - 1, n - 1);
          draw();
          await new Promise(resolve => requestAnimationFrame(resolve));
        }
        completeScanIndex = n - 1;
        draw();

        await sleep(3000);
        
        if (CONFIG.loopAnimation) {
          isRunning = false;
          generateArray();
          scanComplete = false;
          await sleep(100);
          startSort();
        } else {
          isRunning = false;
        }
      }
    }

    window.addEventListener('resize', resize);
    resize();
    generateArray();
    startSort();
  </script>
</body>
</html>
        <script type="module">
            let height = 0

            function sendEmbedHeight() {
                window.parent.postMessage({
                    embedHeight: height
                }, "*")
            }

            const observer = new ResizeObserver((entries) => {
                if (entries.length !== 1) return
                const entry = entries[0]
                if (entry.target !== document.body) return

                height = entry.contentRect.height
                sendEmbedHeight()
            })

            observer.observe(document.body)

            window.addEventListener("message", (event) => {
                if (event.source !== window.parent) return
                if (event.data !== "getEmbedHeight") return
                sendEmbedHeight()
            })
        </script>
    <body>
</html>
">
      </iframe>
    </div>
  </header>
  )
}
