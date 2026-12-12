import type { LanguageId } from "../content";

const pt = {
  tagline: "Música, sem ruído.",
  intro: "Player 100% grátis e de código aberto para Android, Linux e Windows. Sem conta, nunca pede pagamento e importa playlists de outros streamings.",
  download: "Baixar o Zenify", site: "Site do Zenify", code: "Código-fonte", views: "Explorar o Zenify", desktop: "Ver no desktop",
  screens: {
    player: ["Player", "A cor da capa acompanha a faixa, com letras sincronizadas e fila já integradas.", "Player em janela compacta com capa, faixa, letras e fila"],
    free: ["100% Grátis", "Sem conta, sem anúncios e sem paywall. Nunca vai pedir pagamento ou assinatura.", "Zenify com modo offline, sem conta e sem anúncios"],
    import: ["Importar", "Traga suas playlists e músicas de outros streamings facilmente.", "Biblioteca do Zenify com importação de playlists de outros streamings"],
    home: ["Moods e Mix", "Escolha um clima ou descubra um mix pessoal.", "Página inicial com playlists sugeridas e favoritos"],
    recap: ["Time Machine", "Revisite o que você ouviu no mês.", "Retrospectiva com artistas e faixas mais ouvidos"],
    sync: ["Local Sync", "Sua biblioteca passa de um aparelho a outro pelo Wi-Fi.", "Configurações da sincronização local e aparelhos pareados"],
  },
};
export const zenifyCopy: Record<LanguageId, typeof pt> = {
  pt,
  en: {
    tagline: "Music without the noise.",
    intro: "100% free, open-source player for Android, Linux and Windows. No account required, never asks for payment, and imports from other streaming services.",
    download: "Download Zenify", site: "Zenify website", code: "Source code", views: "Explore Zenify", desktop: "See desktop view",
    screens: {
      player: ["Player", "Album colours follow each track, with synced lyrics and queue built right in.", "Compact player with artwork, track, synced lyrics and queue"],
      free: ["100% Free", "No account, no ads, no paywall. It will never ask for payment or a subscription.", "Zenify with offline downloads, no account and no ads"],
      import: ["Import", "Bring your playlists and tracks from other streaming services easily.", "Zenify library with playlist import from other streaming services"],
      home: ["Moods and Mix", "Pick a mood or discover a personal mix.", "Home screen with suggested playlists and favourites"],
      recap: ["Time Machine", "Revisit your listening month by month.", "Listening recap with top artists and tracks"],
      sync: ["Local Sync", "Move your library between devices over Wi-Fi.", "Local Sync settings with paired devices"],
    },
  },
  es: {
    tagline: "Música sin ruido.",
    intro: "Reproductor 100% gratis y de código abierto para Android, Linux y Windows. Sin cuenta, nunca pide pago e importa playlists de otros streamings.",
    download: "Descargar Zenify", site: "Sitio de Zenify", code: "Código fuente", views: "Explorar Zenify", desktop: "Ver en escritorio",
    screens: {
      player: ["Reproductor", "Los colores de la portada acompañan la pista, con letras sincronizadas y cola integradas.", "Reproductor compacto con portada, pista, letras y cola"],
      free: ["100% Gratis", "Sin cuenta, sin anuncios y sin muros de pago. Nunca pedirá pago ni suscripción.", "Zenify con descargas sin conexión, sin cuenta y sin anuncios"],
      import: ["Importar", "Trae tus playlists y canciones desde otros servicios de streaming fácilmente.", "Biblioteca de Zenify con importación de playlists desde otros servicios"],
      home: ["Moods y Mix", "Elige un estado de ánimo o descubre un mix personal.", "Inicio con listas sugeridas y favoritos"],
      recap: ["Time Machine", "Vuelve a escuchar lo que marcó tu mes.", "Resumen mensual con artistas y pistas destacados"],
      sync: ["Local Sync", "Lleva tu biblioteca de un dispositivo a otro por Wi-Fi.", "Ajustes de sincronización local con dispositivos emparejados"],
    },
  },
};
