import { getImage } from 'astro:assets';

/**
 * OG-картинка сторінки (рішення Івана 04.12): фото з hero, обрізане до 1200×630 (формат прев'ю
 * у Facebook, Telegram, Viber). JPEG, бо WebP підтримують не всі месенджери.
 */
export async function ogImage(src: ImageMetadata, position = 'center'): Promise<string> {
  const img = await getImage({ src, width: 1200, height: 630, fit: 'cover', position, format: 'jpg', quality: 80 });
  return img.src;
}
