// FONTE ÚNICA das informações do produto mostradas no site.
// Tudo aqui foi conferido no app (vozue/) e nos executáveis em builds/ em 23/12/2026.
// Ao lançar uma versão nova: atualize VERSAO, os arquivos (tamanho) e os "url" dos downloads.

export const VERSAO = '1.0.0'
export const DATA_VERSAO = '2026-12-23'

// Quantidade de vozes e temas: o site NÃO cita números (eles mudam a cada versão); os textos falam da variedade.

// Atraso de ponta a ponta medido no Linux (RELATORIO-DESEMPENHO-E-BUILDS.md). Nos outros sistemas ainda não foi medido.
export const LATENCIA = { faixa: '90 a 115 ms', onde: 'medido no Linux' }

// Canal de suporte e licença: deixe vazio enquanto não existirem (o site avisa que estão "em breve").
export const SUPORTE = { url: '', email: '' }
export const LICENCA = ''

// status: 'pronto' (testado) | 'beta' (compilado, ainda sem teste no sistema real) | 'dev' (em desenvolvimento, sem arquivo)
// url: link do arquivo (Google Drive: cole o link de compartilhar do ARQUIVO, não da pasta; o site converte para download direto).
// Vazio: no `npm run dev` baixa da pasta builds/; no build de produção usa VITE_DOWNLOAD_BASE + nome (se definido).
// O tamanho e o SHA-256 vêm do arquivo real em builds/ (não precisa digitar).
export const SISTEMAS = {
  windows: {
    pasta: 'https://drive.google.com/drive/folders/1Fo9N8GUmfu4pR9A1YNEgHaMagzeuLIah', // pasta no Drive (referência; os botões usam o link de cada arquivo)
    nome: 'Windows', icone: 'windows', status: 'beta',
    resumo: 'Windows 10 e 11 · 64 bits',
    arquivos: [
      { nome: 'Instalador', botao: 'Baixar instalador', formato: '.exe', arquivo: 'Vozue-windows-x64-setup.exe', arquitetura: 'x64', url: 'https://drive.google.com/file/d/16Llz7KtDfI15N9mBRi_s1XohSt2vDrlt/view', principal: true },
      { nome: 'Portátil, sem instalar', formato: '.exe', arquivo: 'Vozue-windows-x64.exe', arquitetura: 'x64', url: 'https://drive.google.com/file/d/177gWBi3DoQqoTtmy0pxBO5ZD_eh7a9Ue/view' },
    ],
    requisitos: ['Windows 10 ou 11 (64 bits)', 'WebView2 (já vem no Windows; o instalador baixa se faltar)', 'Para usar no Discord e nos jogos: driver gratuito VB-CABLE (o Vozuê guia a instalação)'],
    avisos: ['O app ainda não é assinado digitalmente: na primeira abertura o Windows pode mostrar "O Windows protegeu o computador". Clique em "Mais informações" e depois em "Executar assim mesmo".'],
    instalar: ['Baixe o instalador e abra.', 'Siga os passos e abra o Vozuê.', 'Instale o VB-CABLE quando o app pedir e escolha "CABLE Output" como microfone no Discord ou no jogo.'],
  },
  macos: {
    pasta: 'https://drive.google.com/drive/folders/1QczGLQHdgjSIopdIt9i_dBquOKGeaMM5', // pasta no Drive (referência; os botões usam o link de cada arquivo)
    nome: 'macOS', icone: 'apple', status: 'dev', // vira "Beta" sozinho quando um .dmg existir (url preenchida ou arquivo em builds/macos)
    resumo: 'Mac com chip Apple ou Intel · macOS 11+',
    // soQuandoExistir: o arquivo só aparece no site quando tiver "url" (ex.: link do Drive) ou existir em builds/macos.
    arquivos: [
      { nome: 'Mac com chip Apple (M1, M2, M3, M4)', botao: 'Baixar para Mac', formato: '.dmg', arquivo: 'Vozue-macos-arm64.dmg', arquitetura: 'arm64', url: '', principal: true, soQuandoExistir: true },
      { nome: 'Mac com processador Intel', formato: '.dmg', arquivo: 'Vozue-macos-x64.dmg', arquitetura: 'x64', url: '', soQuandoExistir: true },
    ],
    requisitos: ['macOS 11 (Big Sur) ou mais novo', 'Mac com chip Apple ou Intel (em menu Apple > Sobre Este Mac aparece "Chip" ou "Processador")', 'Para usar em outros apps: driver gratuito BlackHole 2ch (o Vozuê guia a instalação)'],
    avisos: ['O Vozuê ainda não é assinado pela Apple. Por isso, na primeira vez, o macOS pede uma confirmação para abrir: é só seguir os passos de "Como instalar".'],
    instalar: [
      'Baixe o .dmg do seu Mac (chip Apple ou Intel), abra e arraste o Vozuê para a pasta Aplicativos.',
      'Na primeira vez, abra a pasta Aplicativos, clique com o botão direito (ou Control + clique) no Vozuê e escolha "Abrir". Na janela que aparecer, clique em "Abrir" de novo.',
      'No macOS 15 (Sequoia) ou mais novo: tente abrir o Vozuê uma vez, depois vá em Ajustes do Sistema > Privacidade e Segurança, role até o fim e clique em "Abrir Mesmo Assim".',
      'Se aparecer "o Vozuê está danificado e não pode ser aberto", abra o Terminal e rode: xattr -cr /Applications/Vozue.app (depois abra de novo).',
      'Permita o uso do microfone e, para usar no Discord ou nos jogos, instale o BlackHole 2ch e escolha "BlackHole 2ch" como microfone no app.',
    ],
  },
  linux: {
    pasta: 'https://drive.google.com/drive/folders/1ijXEv9QZpKyDqDMUDUL3w4isltszwn5g', // pasta no Drive (referência; os botões usam o link de cada arquivo)
    nome: 'Linux', icone: 'linux', status: 'pronto',
    resumo: 'Ubuntu, Fedora, Mint e outras · x86_64',
    arquivos: [
      { nome: 'AppImage, qualquer distribuição', botao: 'Baixar AppImage', formato: '.AppImage', arquivo: 'Vozue-linux-x86_64.AppImage', arquitetura: 'x86_64', url: 'https://drive.google.com/file/d/1AVBfvd2a1_Ef0HAanL9kmxxXPNy-Pbqe/view', principal: true },
      { nome: 'Pacote para Ubuntu, Debian e Mint', formato: '.deb', arquivo: 'Vozue-linux-amd64.deb', arquitetura: 'amd64', url: 'https://drive.google.com/file/d/1VegTj7F6IoGVtwdrL5OsgRQPRulr5kFh/view' },
    ],
    requisitos: ['Computador 64 bits (x86_64)', 'PipeWire (padrão no Ubuntu 22.10+, Fedora, Mint 22 e outras)', 'O .deb instala sozinho as dependências (pipewire-bin, WebKitGTK 4.1, GTK 3)'],
    avisos: ['Sem driver: o Vozuê cria sozinho o microfone "Vozuê Microfone".'],
    instalar: ['AppImage: clique com o botão direito, Propriedades, e marque "Permitir executar como programa". Ou rode no terminal: chmod +x Vozue-linux-x86_64.AppImage', 'Abra o Vozuê e escolha "Vozuê Microfone" no app de chamada ou no jogo.'],
  },
  android: {
    pasta: 'https://drive.google.com/drive/folders/1vrJGRTD0CeQp_GY7JnK6BrdCuAPP1ZDT', // pasta no Drive (referência; os botões usam o link de cada arquivo)
    nome: 'Android', icone: 'android', status: 'beta',
    resumo: 'Android 7 ou mais novo · celular',
    arquivos: [
      { nome: 'APK', botao: 'Baixar APK', formato: '.apk', arquivo: 'Vozue-android.apk', arquitetura: 'arm64, armv7 e x86_64', url: 'https://drive.google.com/file/d/1nuT5v4c_uOkeG5k10fQ3uU9epEvATQiM/view', principal: true },
    ],
    requisitos: ['Android 7.0 ou mais novo', 'Permissão de microfone'],
    avisos: ['O Android não permite microfone virtual: no celular, o Vozuê aplica a voz no fone e nas gravações, que você salva e compartilha. Ele não muda a voz dentro de outros apps (WhatsApp, Discord).', 'Com o app fora da tela, o Android pode pausar o áudio.'],
    instalar: ['Baixe o APK no celular e abra.', 'Se o Android pedir, permita "instalar apps desconhecidos" para o navegador.', 'Abra o Vozuê e permita o uso do microfone.'],
  },
}

export const STATUS = {
  pronto: { rotulo: 'Disponível', classe: 'ok' },
  beta: { rotulo: 'Beta', classe: 'beta', dica: 'Versão de teste: compilada, ainda sem testes amplos neste sistema.' },
  dev: { rotulo: 'Em desenvolvimento', classe: 'dev' },
}

// Sistemas com arquivo pronto (pronto ou beta), para textos como "Para Windows, Linux e Android".
// Arquivo disponível: os "soQuandoExistir" só contam depois de ter url (no build de produção, o site não vê builds/).
export const disponivel = (a) => !a.soQuandoExistir || !!a.url
export const comArquivo = (s) => s.arquivos.some(disponivel)
export const SISTEMAS_COM_ARQUIVO = Object.values(SISTEMAS).filter(comArquivo).map((s) => s.nome)
export const listaNomes = (l) => (l.length > 1 ? l.slice(0, -1).join(', ') + ' e ' + l.at(-1) : l[0] || '')

// Novidades da versão (changelog)
export const NOVIDADES = [
  { versao: '1.0.0', data: DATA_VERSAO, itens: [
    'Primeira versão pública: vozes de personagem com timbre próprio, ajustes finos e vozes salvas.',
    'Microfone virtual automático no Linux; assistente para VB-CABLE (Windows) e BlackHole (macOS).',
    'Soundboard com pastas, teclas de atalho, atalhos globais e pastas vinculadas.',
    'Gravação da voz modificada, redução de ruído e volume automático.',
    'Temas prontos, modo claro e escuro e criador de temas.',
  ] },
]

// Texto do botão principal de download conforme o sistema do visitante (nunca promete arquivo que não existe).
export function rotuloDownload(id) {
  const s = SISTEMAS[id]
  return s && comArquivo(s) ? `Baixar para ${s.nome}` : 'Ver downloads'
}
export const iconeDownload = (id) => (SISTEMAS[id] && comArquivo(SISTEMAS[id]) ? SISTEMAS[id].icone : 'baixar')
