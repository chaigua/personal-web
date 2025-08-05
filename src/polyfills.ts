// src/polyfills.ts
import { Buffer } from 'buffer';

// 将 Buffer 附加到全局 window 对象上，这样任何库都可以访问到它
window.Buffer = Buffer;