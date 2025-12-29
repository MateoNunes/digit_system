import mammoth from 'mammoth';

export const parseFile = async (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onload = async (e) => {
      const arrayBuffer = e.target?.result as ArrayBuffer;

      if (file.name.endsWith('.docx')) {
        try {
          const result = await mammoth.extractRawText({ arrayBuffer: arrayBuffer });
          resolve(result.value);
        } catch (error) {
          reject(new Error("Word 文档解析失败，请确保文档未加密。"));
        }
      } else if (file.type === 'text/plain' || file.name.endsWith('.txt') || file.name.endsWith('.md')) {
        // For text files, we need to read as text, but FileReader read as ArrayBuffer above.
        // Let's rely on TextDecoder or just re-read. Re-reading is simpler for clarity here.
        const textReader = new FileReader();
        textReader.onload = (ev) => resolve(ev.target?.result as string);
        textReader.onerror = () => reject(new Error("文件读取失败"));
        textReader.readAsText(file);
      } else {
        reject(new Error("不支持的文件格式。请上传 .docx 或 .txt 文件。"));
      }
    };

    reader.onerror = () => reject(new Error("文件读取错误"));

    if (file.name.endsWith('.docx')) {
      reader.readAsArrayBuffer(file);
    } else {
      reader.readAsText(file);
    }
  });
};
