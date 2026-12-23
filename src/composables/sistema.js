// Descobre o sistema de quem está visitando, para sugerir o download certo.
export function detectarSistema() {
  const ua = (navigator.userAgent || '').toLowerCase()
  const plat = (navigator.userAgentData?.platform || navigator.platform || '').toLowerCase()
  if (/android/.test(ua)) return 'android'
  if (/iphone|ipad|ipod/.test(ua)) return 'ios'
  if (/win/.test(plat) || /windows/.test(ua)) return 'windows'
  if (/mac/.test(plat) || /mac os/.test(ua)) return 'macos'
  if (/linux|x11/.test(plat) || /linux/.test(ua)) return 'linux'
  return 'windows'
}
