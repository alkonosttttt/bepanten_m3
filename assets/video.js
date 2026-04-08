// function videoPlayer(startButton, startedClass) {
//     if (document.querySelector("video")) {
//         const videoPosters = document.querySelectorAll(`.${startButton}`);
//         const videos = document.querySelectorAll("video");

//         let videoPlay = (videoId) => {
//             for (let poster of videoPosters) {
//                 if (poster.dataset.target === videoId) {
//                     poster.classList.add(`${startedClass}`);
//                 }
//             }
//             for (let video of videos) {
//                 if (video.dataset.target === videoId) {
//                     video.play();
//                     video.setAttribute("controls", "true");
//                 }
//             }
//         };

//         let videoStop = (videoId) => {
//             for (let video of videos) {
//                 if (video.dataset.target === videoId) {
//                     video.pause();
//                 }
//             }
//         };

//         for (let poster of videoPosters) {
//             poster.addEventListener("click", (e) => {
//                 e.preventDefault();
//                 let videoId = poster.dataset.target;
//                 videoPlay(videoId);
//             });
//         }

//         for (let video of videos) {
//             video.addEventListener("click", (e) => {
//                 e.preventDefault();
//                 if (video.paused) {
//                     video.play();
//                 } else {
//                     video.pause();
//                 }
//             });
//         }
//     }
// }

// videoPlayer("startVideoButton", "startedVideoClass");
