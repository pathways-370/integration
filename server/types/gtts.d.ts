declare module 'gtts' {
  class gTTS {
    constructor(text: string, language?: string);
    save(path: string, callback: (err: Error | null) => void): void;
  }
  export = gTTS;
}