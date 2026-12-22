import { describe, expect, it } from 'vitest';
import { isLowEndDevice } from './device';

const navigatorWith = (fields: Record<string, number>) => fields as unknown as Navigator;

describe('isLowEndDevice', () => {
  it('considère modeste un appareil à quatre cœurs ou moins', () => {
    expect(isLowEndDevice(navigatorWith({ hardwareConcurrency: 4 }))).toBe(true);
    expect(isLowEndDevice(navigatorWith({ hardwareConcurrency: 2 }))).toBe(true);
  });

  it('considère modeste un appareil à quatre Go de mémoire ou moins', () => {
    expect(isLowEndDevice(navigatorWith({ hardwareConcurrency: 8, deviceMemory: 4 }))).toBe(true);
  });

  it('considère capable un appareil bien doté', () => {
    expect(isLowEndDevice(navigatorWith({ hardwareConcurrency: 8, deviceMemory: 8 }))).toBe(false);
  });

  it('considère capable un navigateur qui ne donne pas la mémoire', () => {
    expect(isLowEndDevice(navigatorWith({ hardwareConcurrency: 8 }))).toBe(false);
  });
});
