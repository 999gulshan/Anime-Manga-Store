console.log("PAGE:", location.pathname);
// navbar
(() => {
  const links = document.querySelectorAll(".nav-link");

  const path = location.pathname.split("/").pop();

  links.forEach((link) => {
    const href = link.getAttribute("href");

    if (!href) return;

    const linkPage = href.split("/").pop();

    if (linkPage === path) {
      link.classList.add("active-link");
    } else {
      link.classList.remove("active-link");
    }
  });
})();

// end

const videos = [
  "https://cdn.pixabay.com/video/2025/03/18/265651_large.mp4",
  "https://cdn.pixabay.com/video/2023/01/06/145578-787481766_large.mp4",
  "https://cdn.pixabay.com/video/2022/08/21/128646-741704858_medium.mp4",
  "https://cdn.pixabay.com/video/2024/06/05/215407_medium.mp4",
  "https://cdn.pixabay.com/video/2021/10/01/90408-626004752_medium.mp4",
  "https://cdn.pixabay.com/video/2022/08/15/127915-739777024_large.mp4",
  "https://cdn.pixabay.com/video/2024/03/01/202600-918484146_medium.mp4",
  "https://cdn.pixabay.com/video/2025/06/11/285203_medium.mp4",
  "https://cdn.pixabay.com/video/2025/04/07/270470_medium.mp4",
  "https://cdn.pixabay.com/video/2023/10/24/186326-877653666_medium.mp4",
  "https://cdn.pixabay.com/video/2025/04/07/270507_medium.mp4",
  "https://cdn.pixabay.com/video/2021/10/21/92718-637669246_medium.mp4",
  "https://cdn.pixabay.com/video/2025/03/18/265641_large.mp4",
  "https://cdn.pixabay.com/video/2022/01/14/104372-666197751_large.mp4",
  "https://cdn.pixabay.com/video/2026/02/01/331618_large.mp4",
  "https://cdn.pixabay.com/video/2025/11/27/318357_large.mp4",
  "https://cdn.pixabay.com/video/2022/08/10/127433-738466676_large.mp4",
  "https://cdn.pixabay.com/video/2024/03/22/205149-926444027_large.mp4",
  "https://cdn.pixabay.com/video/2025/03/23/266881_large.mp4",
  "https://cdn.pixabay.com/video/2022/01/04/103434-662525884_large.mp4",
  "https://cdn.pixabay.com/video/2021/10/10/91562-629172467_large.mp4",
  "https://cdn.pixabay.com/video/2023/09/10/179996-863378242_large.mp4",
  "https://cdn.pixabay.com/video/2024/03/13/204076-923169381_large.mp4",
  "https://cdn.pixabay.com/video/2024/03/13/204078-923169400_large.mp4",
];

const gallery = document.getElementById("videoGallery");
const loadMoreBtn = document.getElementById("loadMoreBtn");

const VIDEOS_PER_LOAD = 8;
let currentIndex = 0;

function loadVideos() {
  const nextVideos = videos.slice(currentIndex, currentIndex + VIDEOS_PER_LOAD);

  nextVideos.forEach((videoUrl, index) => {
    const card = document.createElement("div");

    card.className = "bg-zinc-900 rounded-xl shadow-md overflow-hidden";

    card.innerHTML = `
<div
  class="video-placeholder w-full h-40 md:h-56 bg-zinc-900 flex items-center justify-center cursor-pointer rounded-t-xl"
  data-src="${videoUrl}"
>
  <span class="text-white text-5xl">▶</span>
</div>

<div class="p-4">
  <button
    onclick="downloadVideo('${videoUrl}','video-${currentIndex + index + 1}.mp4')"
    class="block w-full text-center bg-green-600 hover:bg-green-700 text-white py-2 rounded-lg"
  >
    Download Video
  </button>
</div>
`;

    gallery.appendChild(card);
  });

  currentIndex += VIDEOS_PER_LOAD;

  if (currentIndex >= videos.length) {
    loadMoreBtn.style.display = "none";
  }
}

loadVideos();

loadMoreBtn.addEventListener("click", loadVideos);

document.addEventListener("click", (e) => {
  const placeholder = e.target.closest(".video-placeholder");

  if (!placeholder) return;

  // Already loaded? Don't recreate the video.
  if (placeholder.dataset.loaded === "true") return;

  placeholder.dataset.loaded = "true";

  const src = placeholder.dataset.src;

  placeholder.innerHTML = `
    <video
      class="w-full h-full object-cover"
      controls
      autoplay
    >
      <source src="${src}" type="video/mp4">
    </video>
  `;

  placeholder.classList.remove("flex", "items-center", "justify-center");
});

async function downloadVideo(url, filename) {
  try {
    const response = await fetch(url);
    const blob = await response.blob();

    const blobUrl = URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = blobUrl;
    a.download = filename;

    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);

    URL.revokeObjectURL(blobUrl);
  } catch (error) {
    console.error(error);
  }
}
