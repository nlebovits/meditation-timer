let audioContext: AudioContext | null = null;
let gongBuffer: AudioBuffer | null = null;

export async function initAudio(): Promise<void> {
  if (typeof window === "undefined") return;

  if (!audioContext) {
    audioContext = new AudioContext();
  }

  if (!gongBuffer) {
    try {
      const response = await fetch("/gong.mp3");
      const arrayBuffer = await response.arrayBuffer();
      gongBuffer = await audioContext.decodeAudioData(arrayBuffer);
    } catch (error) {
      console.error("Failed to load gong sound:", error);
    }
  }
}

export async function playGong(volume: number): Promise<void> {
  if (!audioContext || !gongBuffer) {
    await initAudio();
  }

  if (!audioContext || !gongBuffer) {
    console.error("Audio not initialized");
    return;
  }

  const source = audioContext.createBufferSource();
  const gainNode = audioContext.createGain();

  source.buffer = gongBuffer;
  gainNode.gain.value = volume / 100;

  source.connect(gainNode);
  gainNode.connect(audioContext.destination);

  source.start(0);
}
