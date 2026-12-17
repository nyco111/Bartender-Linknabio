# Bartender de Respeto

Página estática de seleção de idioma para o manual Bartender de Respeto.

## Uso local

Abra `index.html` ou execute `python -m http.server 8000` nesta pasta e acesse `http://localhost:8000`.

## GitHub Pages

Em **Settings → Pages**, selecione **Deploy from a branch**, a branch `main` e a pasta `/ (root)`.

## Arquivos

- `index.html` contém o conteúdo, o CSS e o JavaScript compactados.
- `assets/profile.jpg` mantém a foto original em resolução completa e serve de alternativa e imagem de compartilhamento.
- `assets/profile-*.webp` contém versões responsivas sem perdas de compressão, geradas a partir da foto original.
- `assets/fonts` contém as fontes locais com os caracteres usados na página e as respectivas licenças OFL.

Os botões direcionam aos sites de cada idioma com os parâmetros UTM configurados. Ao adicionar caracteres fora dos conjuntos atuais das fontes, amplie os arquivos WOFF2 ou use uma fonte alternativa.
