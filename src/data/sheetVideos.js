import { useEffect, useState } from "react";
import { getVideoId, videoLinks } from "./video.js";

// Google Sheet-er "Publish to web" CSV link ekhane boshan
const SHEET_URL = "https://docs.google.com/spreadsheets/d/e/2PACX-1vQCL4wy_ipqdX4FpKniJWFPG9JGLsfXE5glN6DJO7UZbq0_CnJ9WRi2odmIrnlvQrubXX7Y9Ghfzj5y/pub?gid=0&single=true&output=csv";

// Comma ba quote thakleo CSV thik moto porte pare
function parseCSV(text) {
  const rows = [[]];
  let cell = "";
  let quoted = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted) {
      if (c !== '"') cell += c;
      else if (text[i + 1] === '"') cell += text[++i];
      else quoted = false;
    } else if (c === '"') quoted = true;
    else if (c === "," || c === "\n") {
      rows.at(-1).push(cell.trim());
      cell = "";
      if (c === "\n") rows.push([]);
    } else cell += c;
  }
  rows.at(-1).push(cell.trim());
  return rows;
}

function toVideos(text) {
  const result = {};
  // Prothom row holo heading: floor, title, link
  for (const [floor, title, link] of parseCSV(text).slice(1)) {
    const id = getVideoId(link);
    if (!floor || !id) continue;
    const key = floor.toLowerCase();
    (result[key] ||= []).push({ type: "video", title: title || "Police Plaza", ...videoLinks(link) });
  }
  return result;
}

let request; // Sheet ekbar-i load hobe

export function useSheetVideos() {
  const [videos, setVideos] = useState({});

  useEffect(() => {
    request ||= fetch(SHEET_URL)
      .then((res) => (res.ok ? res.text() : ""))
      .then(toVideos)
      .catch(() => ({})); // Sheet na pele website-er purono video cholbe
    request.then(setVideos);
  }, []);

  return videos;
}