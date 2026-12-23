// Loja do Vozuê: dados de EXEMPLO (ainda não existe back-end). Veja vozue/docs/LOJA-MARKETPLACE.md.
// Itens, autores e preços são EXEMPLOS fictícios, só para mostrar como a loja vai funcionar (sem notas nem downloads inventados).
// tipo: voz | tema | som | pacote · preco em reais (0 = grátis) · demo: id de áudio do site para ouvir
export const CATEGORIAS = [
  { id: 'tudo', nome: 'Tudo' }, { id: 'voz', nome: 'Vozes' }, { id: 'tema', nome: 'Temas' },
  { id: 'som', nome: 'Sons' }, { id: 'pacote', nome: 'Pacotes' },
]

export const ITENS = [
  { id: 'vovo-fofoqueira', tipo: 'voz', nome: 'Vovó Fofoqueira', autor: 'Lia Sonora', emoji: '👵', preco: 0, demo: 'velha', destaque: true,
    descricao: 'Voz de vovó animada, com um tremor leve e muita expressão. Perfeita para áudios no grupo da família.' },
  { id: 'robo-anos-80', tipo: 'voz', nome: 'Robô Anos 80', autor: 'Pixel Bros', emoji: '🤖', preco: 4.9, demo: 'robo',
    descricao: 'Robô retrô com chiado de fita e eco metálico. Bip bop garantido.' },
  { id: 'monstro-do-armario', tipo: 'voz', nome: 'Monstro do Armário', autor: 'Noite Sombria', emoji: '😈', preco: 2.9, demo: 'demonio',
    descricao: 'Grave, rouco e assustador na medida para histórias de terror na call.' },
  { id: 'gigante-gentil', tipo: 'voz', nome: 'Gigante Gentil', autor: 'Lia Sonora', emoji: '🗿', preco: 0, demo: 'gigante',
    descricao: 'Grave e enorme, mas simpático. Ho ho ho.' },
  { id: 'synthwave', tipo: 'tema', nome: 'Synthwave', autor: 'Neon Lab', emoji: '🌆', preco: 0, cores: ['#ff2a6d', '#05d9e8', '#1a1033'], destaque: true,
    descricao: 'Rosa e ciano sobre roxo profundo, direto dos anos 80.' },
  { id: 'cafe-da-manha', tipo: 'tema', nome: 'Café da Manhã', autor: 'Tons Claros', emoji: '☕', preco: 0, cores: ['#c8773a', '#6b8f71', '#fbf3e8'],
    descricao: 'Tema claro, quentinho e confortável para usar de dia.' },
  { id: 'matrix', tipo: 'tema', nome: 'Matrix', autor: 'Pixel Bros', emoji: '🟩', preco: 3.9, cores: ['#22c55e', '#86efac', '#050b07'],
    descricao: 'Verde fósforo no preto. Siga o coelho branco.' },
  { id: 'memes-br-2026', tipo: 'som', nome: 'Memes BR 2026', autor: 'Zoeira Inc', emoji: '😂', preco: 0, som: 'fracasso', destaque: true,
    descricao: '40 sons de memes brasileiros, já organizados em pastas e com teclas de atalho.' },
  { id: 'fx-de-jogo', tipo: 'som', nome: 'Efeitos de Jogo', autor: 'Arcade Sound', emoji: '🎮', preco: 5.9, som: 'vitoria',
    descricao: 'Moedas, power-ups, vitória e derrota: 60 efeitos curtinhos no estilo arcade.' },
  { id: 'plateia', tipo: 'som', nome: 'Plateia e Auditório', autor: 'Show de Sons', emoji: '👏', preco: 0, som: 'badumtss',
    descricao: 'Aplausos, risadas, ba-dum-tss e buzina de programa de auditório.' },
  { id: 'kit-streamer', tipo: 'pacote', nome: 'Kit Streamer', autor: 'Neon Lab', emoji: '🎥', preco: 14.9, cores: ['#a855f7', '#22d3ee', '#120f24'],
    descricao: 'Tema exclusivo, 3 vozes de personagem e 50 sons para live. Tudo pronto para importar.' },
  { id: 'kit-terror', tipo: 'pacote', nome: 'Noite de Terror', autor: 'Noite Sombria', emoji: '🕯️', preco: 9.9, cores: ['#dc2626', '#f97316', '#0a0505'],
    descricao: 'Voz de monstro, sussurro, tema escuro e sons de suspense para contar histórias.' },
]

export const formatarPreco = (p) => (p ? p.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' }) : 'Grátis')
