# 🗺️ Mapa CAD Web: a base cadastral no celular, sem internet

PWA que abre um desenho DXF grande (a base cadastral da rede, em SIRGAS 2000 / UTM 22S) no navegador do celular e **continua funcionando offline** depois do primeiro acesso. Feito para a equipe de campo consultar o mapa na rua ou dentro da vala, onde o sinal some.

![Vite](https://img.shields.io/badge/Vite-5-9135FF?style=flat-square&logo=vite&logoColor=white)
![PWA](https://img.shields.io/badge/PWA-offline-5A0FC8?style=flat-square&logo=pwa&logoColor=white)
![dxf-viewer](https://img.shields.io/badge/dxf--viewer-WebGL-333?style=flat-square)

## Recursos

- **DXF direto no navegador**, renderizado em WebGL com o [dxf-viewer](https://github.com/vagran/dxf-viewer). A leitura do arquivo roda num Web Worker, então a tela não trava enquanto o mapa carrega.
- **Offline de verdade:** o service worker (Workbox, via `vite-plugin-pwa`) guarda o app **e o `mapa.dxf`** no cache, com limite elevado para 80 MB.
- **Instalável** na tela inicial do Android e do iPhone, em tela cheia.
- **Botão de enquadrar** que centraliza na área levantada e ignora o carimbo/legenda que o desenho traz perto da origem (0,0), que de outro jeito encolheria o mapa a um ponto.
- **Indicador de offline** e barra de progresso por etapa (fontes, download, leitura, preparação).
- Atualiza sozinho quando uma versão nova é publicada.

## Como usar com o seu mapa

1. Exporte o desenho do CAD em **DXF** e salve como `public/mapa.dxf`.
   O `.gitignore` ignora `.dxf` e `.dwg`, então a base **não** vai para o repositório.
2. Ajuste `MAP_BOUNDS` em `src/main.js` para a área do seu levantamento (em coordenadas do desenho):

   ```js
   const MAP_BOUNDS = { minX: 708000, maxX: 745000, minY: 7002000, maxY: 7032000 }
   ```

3. Rode localmente:

   ```bash
   npm install
   npm run dev
   ```

4. Gere a versão final e publique a pasta `dist/` em qualquer hospedagem estática **com HTTPS** (o service worker exige):

   ```bash
   npm run build
   npm run preview   # opcional: testa o build, inclusive pelo celular na mesma rede
   ```

5. No celular, abra o link **uma vez com internet** e use **Adicionar à tela inicial**. A partir daí o mapa abre sem conexão.

## Estrutura

| Arquivo | Função |
|:--|:--|
| `src/main.js` | Carrega o DXF, enquadramento, progresso e indicador de offline |
| `src/dxfWorker.js` | Worker que faz a leitura do DXF fora da thread principal |
| `vite.config.js` | Configuração do PWA (manifest, ícones, cache de até 80 MB) |
| `public/fonts/` | Fonte usada nos textos do desenho (Roboto) |
| `public/icons/` | Ícones do app |
