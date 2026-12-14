const dropzone = document.getElementById("dropzone");
const fileInput = document.getElementById("file");
const preview = document.getElementById("preview");
const placeholder = document.getElementById("placeholder");
const runBtn = document.getElementById("run");
const copyBtn = document.getElementById("copy");
const out = document.getElementById("out");
const statusEl = document.getElementById("status");
const langEl = document.getElementById("lang");
const progressWrap = document.getElementById("progressWrap");
const bar = document.getElementById("bar");
const progressLabel = document.getElementById("progressLabel");

let currentFile = null;

function setFile(file) {
  if (!file || !file.type.startsWith("image/")) {
    statusEl.textContent = "Please choose an image file.";
    return;
  }
  currentFile = file;
  const url = URL.createObjectURL(file);
  preview.src = url;
  preview.hidden = false;
  placeholder.hidden = true;
  runBtn.disabled = false;
  copyBtn.disabled = true;
  out.value = "";
  statusEl.textContent = `${file.name} · ready`;
}

dropzone.addEventListener("click", (e) => {
  if (e.target.closest("button, select, label")) return;
  fileInput.click();
});
fileInput.addEventListener("change", () => setFile(fileInput.files[0]));

["dragenter", "dragover"].forEach((ev) => {
  dropzone.addEventListener(ev, (e) => {
    e.preventDefault();
    dropzone.classList.add("drag");
  });
});
["dragleave", "drop"].forEach((ev) => {
  dropzone.addEventListener(ev, (e) => {
    e.preventDefault();
    dropzone.classList.remove("drag");
  });
});
dropzone.addEventListener("drop", (e) => setFile(e.dataTransfer.files[0]));

runBtn.addEventListener("click", async () => {
  if (!currentFile) return;
  runBtn.disabled = true;
  progressWrap.hidden = false;
  bar.style.width = "0%";
  progressLabel.textContent = "0%";
  statusEl.textContent = "Recognizing…";
  out.value = "";

  try {
    const { data } = await Tesseract.recognize(currentFile, langEl.value, {
      logger: (m) => {
        if (m.status === "recognizing text" && m.progress != null) {
          const pct = Math.round(m.progress * 100);
          bar.style.width = `${pct}%`;
          progressLabel.textContent = `${pct}%`;
        }
      },
    });
    out.value = (data.text || "").trim();
    copyBtn.disabled = !out.value;
    statusEl.textContent = out.value
      ? `Done · confidence ~${Math.round(data.confidence || 0)}%`
      : "No text detected";
  } catch (err) {
    console.error(err);
    statusEl.textContent = "OCR failed — check console";
  } finally {
    runBtn.disabled = false;
  }
});

copyBtn.addEventListener("click", async () => {
  await navigator.clipboard.writeText(out.value);
  statusEl.textContent = "Copied to clipboard";
});
