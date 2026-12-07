import { describe, expect, it } from 'vitest';
import { PROCESSING_AVAILABLE, PROCESSING_MODES, validateFile, validateLink } from '@/lib/mix-input';

describe('SOUND MIX input and processing boundaries', () => {
  it('does not offer personal processing before a service is connected', () => {
    expect(PROCESSING_AVAILABLE).toBe(false);
  });
  it('provides separate quick and audio-color choices', () => {
    expect(PROCESSING_MODES).toEqual(['quick', 'color']);
  });
  it('accepts a video link and rejects executable URLs', () => {
    expect(validateLink('https://www.youtube.com/watch?v=creator')).toBeNull();
    expect(validateLink('javascript:alert(1)')).not.toBeNull();
    expect(validateLink('not a link')).not.toBeNull();
  });
  it('accepts audio and video while rejecting empty or unrelated files', () => {
    expect(validateFile({ name: 'voice.wav', size: 1200, type: 'audio/wav' })).toBeNull();
    expect(validateFile({ name: 'reel.mp4', size: 1200, type: 'video/mp4' })).toBeNull();
    expect(validateFile({ name: 'voice.wav', size: 0, type: 'audio/wav' })).not.toBeNull();
    expect(validateFile({ name: 'notes.txt', size: 20, type: 'text/plain' })).not.toBeNull();
  });
});