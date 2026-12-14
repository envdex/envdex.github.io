const taskLinks = document.querySelectorAll(".task-link");
const taskVideo = document.querySelector("#task-video");
const taskTitle = document.querySelector("#task-title");
const taskDescription = document.querySelector("#task-description");
const taskSuccess = document.querySelector("#task-success");

function isPlainClick(event) {
  return event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey;
}

for (const link of taskLinks) {
  link.addEventListener("click", (event) => {
    if (!isPlainClick(event)) return;

    event.preventDefault();
    if (!link.hasAttribute("aria-current")) {
      document.querySelector(".task-link[aria-current]")?.removeAttribute("aria-current");
      link.setAttribute("aria-current", "true");

      const title = link.querySelector(".task-label > span").textContent;
      taskTitle.textContent = title;
      taskDescription.textContent = link.dataset.description;
      taskSuccess.textContent = link.dataset.success;
      taskVideo.setAttribute("aria-label", `Real-world ${title.toLowerCase()}`);
      taskVideo.poster = link.querySelector("img").getAttribute("src");
      taskVideo.src = link.href;
    }
    taskVideo.play().catch(() => {
      // Native controls allow playback if the browser declines the request.
    });
    taskVideo.scrollIntoView({ block: "nearest" });
  });
}

const projectVideo = document.querySelector("#project-video");
for (const chapter of document.querySelectorAll(".chapters a")) {
  chapter.addEventListener("click", (event) => {
    if (!isPlainClick(event)) return;

    event.preventDefault();
    projectVideo.currentTime = Number(chapter.dataset.time);
    projectVideo.play().catch(() => {
      // Native controls remain available when playback cannot start here.
    });
    projectVideo.scrollIntoView({ block: "nearest" });
  });
}
