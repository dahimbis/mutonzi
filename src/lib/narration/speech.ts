/**
 * Web Speech API wrapper for text-to-speech narration.
 */

class SpeechNarrator {
  private utterance: SpeechSynthesisUtterance | null = null;
  private supported: boolean = false;

  constructor() {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      this.supported = true;
    }
  }

  isSupported(): boolean {
    return this.supported;
  }

  speak(text: string, onEnd?: () => void): void {
    if (!this.supported) {
      onEnd?.();
      return;
    }

    this.stop();

    this.utterance = new SpeechSynthesisUtterance(text);
    this.utterance.rate = 0.9;
    this.utterance.pitch = 1.0;
    this.utterance.volume = 1.0;

    if (onEnd) {
      this.utterance.onend = onEnd;
      this.utterance.onerror = () => onEnd();
    }

    window.speechSynthesis.speak(this.utterance);
  }

  stop(): void {
    if (!this.supported) return;
    window.speechSynthesis.cancel();
    this.utterance = null;
  }

  isSpeaking(): boolean {
    if (!this.supported) return false;
    return window.speechSynthesis.speaking;
  }
}

let instance: SpeechNarrator | null = null;

export function getNarrator(): SpeechNarrator {
  if (!instance) {
    instance = new SpeechNarrator();
  }
  return instance;
}
