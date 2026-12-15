// (() => {
//     const tag = document.querySelector(".homepage .hero .tag-at-home");
//     if (!tag || typeof gsap === "undefined") return;
//     if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

//     const HIDDEN = "inset(-40% 100% -40% -20%)";
//     const SHOWN  = "inset(-40% -20% -40% -20%)";

//     gsap.set(tag, { clipPath: HIDDEN });          // hide immediately

//     document.fonts.ready.then(() => {             // wait for Hurricane to load
//         gsap.to(tag, {
//             clipPath: SHOWN,
//             duration: 2.4,                        // writing speed
//             delay: 0.5,                           // pause before it starts
//             ease: "power1.inOut",                 // slight ease, like a real pen
//             clearProps: "clipPath"                // leaves no clip behind afterwards
//         });
//     });
// })();