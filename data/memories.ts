
import { PhotoData } from '../types';

/**
 * PRELOADED_MEMORIES
 * 
 * 部署说明：
 * 1. 在项目根目录创建 public/photos 文件夹
 * 2. 将图片 (jpg/png) 放入该文件夹
 * 3. url 填写格式为 "./photos/你的图片名.jpg"
 * 4. text 填写你想在照片背面显示的话
 */

export const PRELOADED_MEMORIES: PhotoData[] = [
  {
    id: 'memory_01',
    // 示例：假设你放了一张叫 1.jpg 的照片在 public/photos 文件夹里
    // url: './photos/1.jpg',
    url: 'https://images.unsplash.com/photo-1512389142860-9c449e58a543?auto=format&fit=crop&q=80&w=800', 
    text: 'Our First Christmas' // <--- 这里写照片背面的文字
  },
  {
    id: 'memory_02',
    // url: './photos/2.jpg',
    url: 'https://images.unsplash.com/photo-1482517967863-00e15c9b44be?auto=format&fit=crop&q=80&w=800',
    text: 'Snowy Day 2023' // <--- 这里写照片背面的文字
  },
  {
    id: 'memory_03',
    // url: './photos/3.jpg',
    url: 'https://images.unsplash.com/photo-1543589077-47d81606c1bf?auto=format&fit=crop&q=80&w=800',
    text: 'Warm Memories' // <--- 这里写照片背面的文字
  }
];
