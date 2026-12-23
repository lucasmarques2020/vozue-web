# Vozuê · site oficial

Site de apresentação e download do **Vozuê**, um modificador de voz em tempo real para Discord, jogos e lives, com soundboard, gravação e temas.

- **Site no ar:** https://vozue.netlify.app
- **App (código do programa):** repositório [`lucasmarques2020/vozue`](https://github.com/lucasmarques2020/vozue). É lá que ficam o motor de voz em Rust, o app Tauri e o workflow que gera os executáveis.
- **Este repositório (`vozue-web`):** só o site. Ele não tem código do app; aponta para os executáveis publicados no Google Drive.

![Imagem de compartilhamento do Vozuê](public/og-vozue.jpg)

## Download do Vozuê (versão 1.0.0)

| Sistema | Arquivo | Tamanho | Status |
|---|---|---|---|
| **Windows** 10 e 11 (64 bits) | [Instalador `.exe`](https://drive.usercontent.google.com/download?id=16Llz7KtDfI15N9mBRi_s1XohSt2vDrlt&export=download&confirm=t) | 4,3 MB | Beta |
| | [Portátil `.exe`, sem instalar](https://drive.usercontent.google.com/download?id=177gWBi3DoQqoTtmy0pxBO5ZD_eh7a9Ue&export=download&confirm=t) | 8,1 MB | Beta |
| **Linux** x86_64 | [AppImage, qualquer distribuição](https://drive.usercontent.google.com/download?id=1AVBfvd2a1_Ef0HAanL9kmxxXPNy-Pbqe&export=download&confirm=t) | 149 MB | Disponível |
| | [Pacote `.deb` (Ubuntu, Debian e Mint)](https://drive.usercontent.google.com/download?id=1VegTj7F6IoGVtwdrL5OsgRQPRulr5kFh&export=download&confirm=t) | 3,6 MB | Disponível |
| **Android** 7 ou mais novo | [APK](https://drive.usercontent.google.com/download?id=1nuT5v4c_uOkeG5k10fQ3uU9epEvATQiM&export=download&confirm=t) | 28,9 MB | Beta |
| **macOS** 11 ou mais novo | Em desenvolvimento ([pasta do Mac](https://drive.google.com/drive/folders/1QczGLQHdgjSIopdIt9i_dBquOKGeaMM5)) | — | Em desenvolvimento |

Pastas no Drive: [Windows](https://drive.google.com/drive/folders/1Fo9N8GUmfu4pR9A1YNEgHaMagzeuLIah) · [Linux](https://drive.google.com/drive/folders/1ijXEv9QZpKyDqDMUDUL3w4isltszwn5g) · [Android](https://drive.google.com/drive/folders/1vrJGRTD0CeQp_GY7JnK6BrdCuAPP1ZDT) · [macOS](https://drive.google.com/drive/folders/1QczGLQHdgjSIopdIt9i_dBquOKGeaMM5)

"Beta" quer dizer que o arquivo foi compilado e validado, mas ainda não foi testado a fundo naquele sistema.

### Windows
- **Requisitos:** Windows 10 ou 11, 64 bits. O WebView2 já vem no Windows, e o instalador baixa se faltar.
- **Para usar no Discord e nos jogos:** instale uma vez o driver gratuito **VB-CABLE**. O próprio Vozuê mostra o passo a passo. Depois, escolha "CABLE Output" como microfone no app de chamada ou no jogo.
- **Aviso na primeira abertura:** o app ainda não tem assinatura digital, então o Windows pode mostrar "O Windows protegeu o computador". Clique em **Mais informações** e depois em **Executar assim mesmo**.

### Linux
- **Requisitos:** computador 64 bits (x86_64) com **PipeWire**, que já é o padrão no Ubuntu 22.10+, no Fedora, no Mint 22 e em outras distribuições.
- **Dependências do `.deb`** (instaladas sozinhas): `pipewire-bin`, `libwebkit2gtk-4.1-0` e `libgtk-3-0`.
- **AppImage:** dê permissão de execução (botão direito → Propriedades → "Permitir executar como programa", ou `chmod +x Vozue-linux-x86_64.AppImage`) e abra.
- **Microfone:** não precisa de driver. O Vozuê cria sozinho o microfone **"Vozuê Microfone"**.

### Android
- **Requisitos:** Android 7.0 ou mais novo e permissão de microfone.
- **Instalação:** abra o APK e permita "instalar apps desconhecidos" para o navegador.
- **Limitação:** o Android não permite microfone virtual. No celular, o Vozuê aplica a voz no fone e nas gravações (que você salva e compartilha), mas não muda a voz dentro de outros apps, como WhatsApp e Discord.

### macOS (quando estiver disponível)
- **Requisitos:** macOS 11 (Big Sur) ou mais novo, em Mac com chip Apple ou Intel. Para usar em outros apps, instale o driver gratuito **BlackHole 2ch**.
- **Primeira abertura:** como o app ainda não é assinado pela Apple, o macOS pede uma confirmação.
  - Em Aplicativos, clique com o botão direito no Vozuê → **Abrir** → **Abrir**.
  - No macOS 15 ou mais novo: tente abrir uma vez, depois vá em **Ajustes do Sistema → Privacidade e Segurança → Abrir Mesmo Assim**.
  - Se o macOS disser que o app "está danificado", rode `xattr -cr /Applications/Vozue.app` no Terminal.

### Verificar os arquivos (SHA-256)

```
29e52c141385c2ebae9d94563a6ec35ce1d45ef884e7e2a519b610f8514068ac  Vozue-windows-x64-setup.exe
656b798199d3d791476ee8d2f8b77973a1f903d850c6dd66a895fe83f494b3a6  Vozue-windows-x64.exe
48a34fed2bd6f90d39906e9c624f2970a5a4e82f4ae29ca4c1fbec7901825953  Vozue-linux-x86_64.AppImage
80e57c5877cd7ca458213a94164a735ebe6c097ec022c42ab325ba11ce3d8c2c  Vozue-linux-amd64.deb
1257f10ee6960511107b695ea70d8653c91f947105482729b38bce3c62346352  Vozue-android.apk
```

## Para quem desenvolve

**Stack:** Vue 3.5 + Vite 8, sem router (as páginas são trocadas pelo hash, como `#/loja`) e sem back-end. Precisa do Node 20 ou mais novo (testado no 22).

```bash
npm install
npm run dev       # http://127.0.0.1:5180
npm run build     # gera a pasta dist/
npm run preview   # serve o dist/ localmente
```

### Onde mudar cada coisa
| Arquivo | O que tem |
|---|---|
| `src/config/produto.js` | **Fonte única** das informações do app: versão, sistemas, arquivos, links de download, requisitos, instalação, avisos, latência, suporte, licença e novidades. |
| `src/config/links.js` | Como o link de cada arquivo é montado. Um link de compartilhar do Google Drive (`…/file/d/<ID>/view`) vira download direto sozinho. |
| `src/config/builds-info.json` | Tamanho e SHA-256 de cada executável. É gerado automaticamente a partir da pasta `../../builds/` sempre que o site roda ou compila na máquina que tem os executáveis. É essa cópia que o Netlify usa. |
| `src/config/personas.js` | Personas fictícias (nomes, cores e textos alternativos). |
| `src/config/loja.js` | Itens de **exemplo** da loja (prévia, sem back-end). |
| `src/composables/` | Áudio da demo (`audio.js`), tema (`tema.js`), detecção do sistema, rolagem e janelas. |
| `public/audio/` | Amostras das vozes: `original/<id>.mp3` (entrada) e `<id>.mp3` (com o efeito do motor do Vozuê). |
| `public/cenas/`, `public/personas/` | Fotos em WebP (640, 960 e 1440 px) e recortes das personas. |
| `public/marca/` | Logo do app (SVG e PNG, para fundo escuro e claro) e ícone. |
| `docs/` | Auditoria do site, comparações antes e depois e propostas de mascote. |

### Nova versão do app
1. Gere os executáveis no repositório `vozue` e copie para a pasta `builds/`, com os mesmos nomes.
2. Rode `npm run build` aqui uma vez. Isso atualiza o `builds-info.json` com os tamanhos e o SHA-256 novos.
3. Suba os arquivos no Drive e cole o link de compartilhar de cada um no campo `url` em `src/config/produto.js`.
4. Atualize `VERSAO`, `DATA_VERSAO` e `NOVIDADES` no mesmo arquivo.

### Variáveis de ambiente (opcionais)
| Variável | Para quê |
|---|---|
| `SITE_URL` | Domínio do site (ex.: `https://vozue.netlify.app`). Gera canonical, `og:url`, imagem OG com endereço completo e `sitemap.xml`. |
| `VITE_DOWNLOAD_BASE` | Endereço base dos executáveis, para arquivos sem `url` (ex.: GitHub Releases). |
| `BUILDS_DIR` | Pasta dos executáveis, se não for `../../builds`. |

### Netlify
- **Comando de build:** `npm run build`
- **Pasta publicada:** `dist`
- **Recomendado:** variável `SITE_URL=https://vozue.netlify.app`

## Observações
- As pessoas das imagens são **personas fictícias**, geradas por IA para ilustração. O site não traz depoimentos de clientes, e os itens da loja são só exemplos.
- As amostras de voz foram feitas com uma voz sintética de teste e processadas pelo motor do Vozuê (DSP clássico, sem IA).

© 2026 Vozuê. Todos os direitos reservados.
