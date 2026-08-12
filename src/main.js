import { Color } from "three"
import { DxfViewer } from "dxf-viewer"
import "./style.css"

const DXF_URL = "/mapa.dxf"
const FONT_URLS = ["/fonts/Roboto-Regular.ttf"]

// The DWG also carries an unrelated sheet-index/legend diagram drawn near local
// origin (0,0), far from the real SIRGAS2000/UTM22S map (~730000, 7020000). The
// library's automatic "fit all" includes that diagram, zooming out so far that the
// real map shrinks to a dot. These bounds (in real map coordinates) cover the actual
// surveyed area and are used instead. Recalibrate if the base map's covered area
// changes substantially.
const MAP_BOUNDS = { minX: 708000, maxX: 745000, minY: 7002000, maxY: 7032000 }

const viewerEl = document.getElementById("viewer")
const fitBtn = document.getElementById("fit-btn")
const offlineIndicator = document.getElementById("offline-indicator")
const progressBox = document.getElementById("progress-box")
const progressText = document.getElementById("progress-text")
const progressBar = document.getElementById("progress-bar")
const errorBox = document.getElementById("error-box")

function workerFactory() {
    return new Worker(new URL("./dxfWorker.js", import.meta.url), { type: "module" })
}

const viewer = new DxfViewer(viewerEl, {
    autoResize: true,
    colorCorrection: true,
    clearColor: new Color("#1b1f24"),
    sceneOptions: {
        wireframeMesh: true
    }
})

const PROGRESS_LABELS = {
    font: "Carregando fontes...",
    fetch: "Baixando mapa...",
    parse: "Interpretando desenho...",
    prepare: "Preparando visualização..."
}

function onProgress(phase, size, total) {
    progressText.textContent = PROGRESS_LABELS[phase] ?? "Carregando..."
    if (total) {
        progressBar.style.width = `${Math.min(100, (size / total) * 100)}%`
    }
}

function fitToBounds() {
    const origin = viewer.GetOrigin()
    viewer.FitView(
        MAP_BOUNDS.minX - origin.x,
        MAP_BOUNDS.maxX - origin.x,
        MAP_BOUNDS.minY - origin.y,
        MAP_BOUNDS.maxY - origin.y,
        0.1
    )
}

fitBtn.addEventListener("click", fitToBounds)

function updateOfflineIndicator() {
    offlineIndicator.classList.toggle("hidden", navigator.onLine)
}
window.addEventListener("online", updateOfflineIndicator)
window.addEventListener("offline", updateOfflineIndicator)
updateOfflineIndicator()

async function loadMap() {
    try {
        await viewer.Load({
            url: DXF_URL,
            fonts: FONT_URLS,
            progressCbk: onProgress,
            workerFactory
        })
        fitToBounds()
        progressBox.classList.add("hidden")
    } catch (error) {
        console.error(error)
        progressBox.classList.add("hidden")
        errorBox.textContent =
            "Não foi possível carregar o mapa. Verifique se o arquivo mapa.dxf está publicado " +
            "e, se estiver sem conexão, abra o app pelo menos uma vez com internet para salvar o cache."
        errorBox.classList.remove("hidden")
    }
}

loadMap()
