export const workflowYml = `name: OCR
on:
  push:
    paths: ["pages/**"]
  workflow_dispatch:
jobs:
  ocr:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - run: sudo apt-get update && sudo apt-get install -y tesseract-ocr tesseract-ocr-spa
      - run: |
          mkdir -p ocr
          for f in pages/*.jpg; do
            n=$(basename "$f" .jpg)
            tesseract "$f" "ocr/$n" -l spa
          done
      - uses: stefanzweifel/git-auto-commit-action@v5
        with:
          commit_message: "OCR automático"
`;

export const procesoMd = `# Proceso reproducible

1. Las imágenes (CC0, Red de Historia de Venezuela) se guardan en \`pages/01.jpg ... 04.jpg\`.
2. GitHub Actions ejecuta Tesseract (español) y guarda el texto en \`ocr/\`.
3. Personas revisan y corrigen el texto en \`reviewed/NN.txt\`, y registran revisor, fecha y notas en \`reviewed/NN.json\`.
4. Criterios de transcripción: se conserva la ortografía original salvo tildes perdidas por el OCR; los nombres de lugar se normalizan.
5. La exposición web lee estos archivos directamente del repositorio.
`;
