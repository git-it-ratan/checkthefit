(() => {
    const homepage = document.getElementById("homepage");
    const canvas = document.querySelector(".hero-bg");
    if (!homepage || !canvas) return;

    const hasCursor = matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!hasCursor || reduceMotion) return;          // CSS background stays

    const gl = canvas.getContext("webgl", { antialias: false });
    if (!gl) return;

    const vert = `
        attribute vec2 a;
        varying vec2 vUv;
        void main() { vUv = a * 0.5 + 0.5; gl_Position = vec4(a, 0.0, 1.0); }`;

    const frag = `
        precision mediump float;
        varying vec2 vUv;
        uniform sampler2D uTex;
        uniform vec2 uRes, uImg, uMouse, uVel;
        uniform float uTime;

        void main() {
            vec2 p = vUv;
            float aspect = uRes.x / uRes.y;

            // distance from cursor (aspect-corrected so the area is a circle)
            vec2 d = (p - uMouse) * vec2(aspect, 1.0);
            float dist = length(d);
            float falloff = smoothstep(0.45, 0.0, dist);

            vec2 offset = vec2(0.0);

            // 1. drag: pixels near the cursor get pulled along its movement
            offset -= uVel * falloff * 1.6;

            // 2. ripples radiating from the cursor, stronger when moving faster
            float speed = length(uVel);
            float amp = clamp(speed * 0.8, 0.0, 0.012);
            offset += normalize(d + 1e-4) * sin(dist * 28.0 - uTime * 2.5) * falloff * amp;

            // 3. very slow ambient wobble so it never feels frozen
            offset += 0.0025 * vec2(sin(p.y * 5.0 + uTime * 0.5), cos(p.x * 5.0 + uTime * 0.4));

            p += offset;

            // background-size: cover
            vec2 ratio = vec2(
                min((uRes.x / uRes.y) / (uImg.x / uImg.y), 1.0),
                min((uRes.y / uRes.x) / (uImg.y / uImg.x), 1.0));
            vec2 uv = vec2(p.x * ratio.x + (1.0 - ratio.x) * 0.5,
                           p.y * ratio.y + (1.0 - ratio.y) * 0.5);

            // tiny zoom so warped edges never show
            uv = (uv - 0.5) / 1.04 + 0.5;

            gl_FragColor = texture2D(uTex, uv);
        }`;

    const compile = (type, src) => {
        const s = gl.createShader(type);
        gl.shaderSource(s, src);
        gl.compileShader(s);
        return s;
    };
    const prog = gl.createProgram();
    gl.attachShader(prog, compile(gl.VERTEX_SHADER, vert));
    gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, frag));
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
    gl.useProgram(prog);

    // full-screen quad
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1, 1,-1, -1,1, 1,1]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, "a");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    const U = (n) => gl.getUniformLocation(prog, n);
    const uRes = U("uRes"), uImg = U("uImg"), uMouse = U("uMouse"), uVel = U("uVel"), uTime = U("uTime");

    const img = new Image();
    img.src = "images/bg3.webp";
    img.onload = () => {
        const tex = gl.createTexture();
        gl.bindTexture(gl.TEXTURE_2D, tex);
        gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
        gl.uniform2f(uImg, img.naturalWidth, img.naturalHeight);

        resize();
        canvas.style.background = "none";   // WebGL takes over from the CSS fallback
        requestAnimationFrame(frame);
    };

    function resize() {
        const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
        canvas.width = canvas.clientWidth * dpr;
        canvas.height = canvas.clientHeight * dpr;
        gl.viewport(0, 0, canvas.width, canvas.height);
        gl.uniform2f(uRes, canvas.width, canvas.height);
    }
    addEventListener("resize", resize);

    // cursor state (all in 0..1 canvas space)
    let target = { x: 0.5, y: 0.5 };
    let mouse = { x: 0.5, y: 0.5 };
    let prev = { x: 0.5, y: 0.5 };
    let vel = { x: 0, y: 0 };

    homepage.addEventListener("mousemove", (e) => {
        const r = canvas.getBoundingClientRect();
        target.x = (e.clientX - r.left) / r.width;
        target.y = 1 - (e.clientY - r.top) / r.height;   // flip y for GL
    });

    let visible = true;
    new IntersectionObserver(([en]) => { visible = en.isIntersecting; }).observe(canvas);

    const t0 = performance.now();
    function frame(now) {
        requestAnimationFrame(frame);
        if (!visible) return;                    // pause when scrolled away

        mouse.x += (target.x - mouse.x) * 0.12;  // trailing smoothness
        mouse.y += (target.y - mouse.y) * 0.12;

        vel.x += ((mouse.x - prev.x) - vel.x) * 0.15;
        vel.y += ((mouse.y - prev.y) - vel.y) * 0.15;
        prev.x = mouse.x; prev.y = mouse.y;

        gl.uniform2f(uMouse, mouse.x, mouse.y);
        gl.uniform2f(uVel, vel.x, vel.y);
        gl.uniform1f(uTime, (now - t0) / 1000);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    }
})();