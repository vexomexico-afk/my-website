// YOUTUBE VIDEO PLAYER
document.addEventListener("DOMContentLoaded", function () {
  const thumbnail = document.querySelector(".video-thumbnail");

  if (!thumbnail) return;

  thumbnail.addEventListener("click", function (event) {
    event.preventDefault();

    const videoContainer = document.createElement("div");
    videoContainer.className = "video-container";

    const iframe = document.createElement("iframe");
    iframe.src = "https://www.youtube.com/embed/AlGNRW3TX00?autoplay=1";

    iframe.title = "My YouTube Video";
    iframe.allow = "autoplay; encrypted-media; picture-in-picture";
    iframe.allowFullscreen = true;

    videoContainer.appendChild(iframe);
    thumbnail.replaceWith(videoContainer);
  });
});




