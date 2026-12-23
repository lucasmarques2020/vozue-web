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
// url: link fixo do arquivo (opcional). Vazio = o site monta o link sozinho (veja src/config/links.js):
//   no `npm run dev` baixa direto da pasta builds/; no build de produção usa VITE_DOWNLOAD_BASE + nome do arquivo.
// O tamanho e o SHA-256 vêm do arquivo real em builds/ (não precisa digitar).
export const SISTEMAS = {
  windows: {
    nome: 'Windows', icone: 'windows', status: 'beta',
    resumo: 'Windows 10 e 11 · 64 bits',
    arquivos: [
      { nome: 'Instalador', botao: 'Baixar instalador', formato: '.exe', arquivo: 'Vozue-windows-x64-setup.exe', arquitetura: 'x64', url: '', principal: true },
      { nome: 'Portátil, sem instalar', formato: '.exe', arquivo: 'Vozue-windows-x64.exe', arquitetura: 'x64', url: '' },
    ],
    requisitos: ['Windows 10 ou 11 (64 bits)', 'WebView2 (já vem no Windows; o instalador baixa se faltar)', 'Para usar no Discord e nos jogos: driver gratuito VB-CABLE (o Vozuê guia a instalação)'],
    avisos: ['O app ainda não é assinado digitalmente: na primeira abertura o Windows pode mostrar "O Windows protegeu o computador". Clique em "Mais informações" e depois em "Executar assim mesmo".'],
    instalar: ['Baixe o instalador e abra.', 'Siga os passos e abra o Vozuê.', 'Instale o VB-CABLE quando o app pedir e escolha "CABLE Output" como microfone no Discord ou no jogo.'],
  },
  macos: {
    nome: 'macOS', icone: 'apple', status: 'dev',
    resumo: 'Apple Silicon e Intel',
    // quando houver build: { nome: 'Apple Silicon e Intel', botao: 'Baixar para Mac', formato: '.dmg', arquivo: 'Vozue-macos.dmg', arquitetura: 'arm64 e x64', url: '', principal: true }
    arquivos: [],
    requisitos: ['Previsto: macOS em Mac com Apple Silicon e Intel', 'Para usar em outros apps: driver gratuito BlackHole 2ch'],
    avisos: ['A versão para Mac ainda está em desenvolvimento: precisa ser compilada num Mac e assinada com certificado da Apple para abrir sem bloqueio.'],
    instalar: [],
  },
  linux: {
    nome: 'Linux', icone: 'linux', status: 'pronto',
    resumo: 'Ubuntu, Fedora, Mint e outras · x86_64',
    arquivos: [
      { nome: 'AppImage, qualquer distribuição', botao: 'Baixar AppImage', formato: '.AppImage', arquivo: 'Vozue-linux-x86_64.AppImage', arquitetura: 'x86_64', url: '', principal: true },
      { nome: 'Pacote para Ubuntu, Debian e Mint', formato: '.deb', arquivo: 'Vozue-linux-amd64.deb', arquitetura: 'amd64', url: '' },
    ],
    requisitos: ['Computador 64 bits (x86_64)', 'PipeWire (padrão no Ubuntu 22.10+, Fedora, Mint 22 e outras)', 'O .deb instala sozinho as dependências (pipewire-bin, WebKitGTK 4.1, GTK 3)'],
    avisos: ['Sem driver: o Vozuê cria sozinho o microfone "Vozuê Microfone".'],
    instalar: ['AppImage: clique com o botão direito, Propriedades, e marque "Permitir executar como programa". Ou rode no terminal: chmod +x Vozue-linux-x86_64.AppImage', 'Abra o Vozuê e escolha "Vozuê Microfone" no app de chamada ou no jogo.'],
  },
  android: {
    nome: 'Android', icone: 'android', status: 'beta',
    resumo: 'Android 7 ou mais novo · celular',
    arquivos: [
      { nome: 'APK', botao: 'Baixar APK', formato: '.apk', arquivo: 'Vozue-android.apk', arquitetura: 'arm64, armv7 e x86_64', url: '', principal: true },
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
export const SISTEMAS_COM_ARQUIVO = Object.values(SISTEMAS).filter((s) => s.arquivos.length).map((s) => s.nome)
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
  return s && s.arquivos.length ? `Baixar para ${s.nome}` : 'Ver downloads'
}
export const iconeDownload = (id) => (SISTEMAS[id]?.arquivos.length ? SISTEMAS[id].icone : 'baixar')
