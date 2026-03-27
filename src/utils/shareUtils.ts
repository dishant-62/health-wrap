import { toPng } from 'html-to-image';

export async function downloadAsImage(elementId: string, filename: string = 'health-wrapped.png') {
  const element = document.getElementById(elementId);
  if (!element) return;

  try {
    const dataUrl = await toPng(element, {
      quality: 1,
      pixelRatio: 2,
    });

    const link = document.createElement('a');
    link.download = filename;
    link.href = dataUrl;
    link.click();
  } catch (error) {
    console.error('Error generating image:', error);
  }
}

export async function shareToSocial(platform: string, text: string = 'Check out my Health Wrapped! 💪') {
  const shareData = {
    title: 'My Health Wrapped',
    text: text,
    url: window.location.href,
  };

  if (platform === 'instagram') {
    window.open('https://www.instagram.com/', '_blank');
    return;
  }

  if (navigator.share && platform === 'native') {
    try {
      await navigator.share(shareData);
    } catch (error) {
      console.error('Error sharing:', error);
    }
  } else {
    const urls: { [key: string]: string } = {
      twitter: `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(window.location.href)}`,
      whatsapp: `https://wa.me/?text=${encodeURIComponent(text + ' ' + window.location.href)}`,
      facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(window.location.href)}`,
    };

    if (urls[platform]) {
      window.open(urls[platform], '_blank');
    }
  }
}

export function recordShare(userId: string, year: number, platform: string) {
  console.log(`Share recorded: ${userId} - ${year} - ${platform}`);
}
