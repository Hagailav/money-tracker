import { createWorker, OEM, PSM } from 'tesseract.js';
import workerPath from 'tesseract.js/dist/worker.min.js?url';
import corePath from 'tesseract.js-core/tesseract-core-lstm.wasm.js?url';
import { parseReceipt } from '../common/receipt';

export async function scanReceipt(file: File, signal: AbortSignal) {
  signal.throwIfAborted();
  const image = await createImageBitmap(file);
  const canvas = document.createElement('canvas');
  try {
    // Bound OCR memory use for high-resolution phone photos.
    const scale = Math.min(1, 2400 / Math.max(image.width, image.height));
    // Widen condensed thermal print in small, narrow receipt scans.
    const condensed = image.width < 480 && image.height >= image.width * 2 && image.height <= 1200;
    canvas.width = Math.round(image.width * (condensed ? 4 : scale));
    canvas.height = Math.round(image.height * (condensed ? 2 : scale));
    const context = canvas.getContext('2d');
    if (!context) throw new Error('Cannot process receipt image');
    if (condensed) context.filter = 'grayscale(1) contrast(2)';
    context.drawImage(image, 0, 0, canvas.width, canvas.height);
  } finally {
    image.close();
  }

  signal.throwIfAborted();
  const worker = await createWorker('heb+eng', OEM.LSTM_ONLY, {
    workerPath, corePath, langPath: '/ocr', errorHandler: console.error,
  });
  const stop = () => { void worker.terminate(); };
  signal.addEventListener('abort', stop);
  try {
    signal.throwIfAborted();
    await worker.setParameters({ tessedit_pageseg_mode: PSM.SINGLE_BLOCK });
    const { data } = await worker.recognize(canvas);
    return parseReceipt(data.text);
  } finally {
    signal.removeEventListener('abort', stop);
    await worker.terminate();
  }
}
