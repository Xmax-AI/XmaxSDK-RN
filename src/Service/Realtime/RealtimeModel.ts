//
//  RealtimeModel.ts
//  XmaxSDK
//
//  Author: 翁跃庭 (Yueting Weng)
//  GitHub: https://github.com/Xmax-AI/XmaxSDK-RN
//
//  Copyright (c) 2026 XMAX.AI PTE. LTD.
//

import type { RealtimeVideoFormat } from './RealtimeVideoFormat';

/**
 * A realtime generation model supported by XmaxSDK.
 */
export enum RealtimeModel {

  /**
   * The X2.1 realtime generation model.
   *
   * @deprecated X2.1 will be phased out. Use RealtimeModel.x2_2 for new integrations.
   */
  x2_1 = 'x2.1',

  /**
   * The X2.1 Flash realtime generation model.
   *
   * @deprecated X2.1 Flash will be phased out. Use RealtimeModel.x2_2_flash for new integrations.
   */
  x2_1_flash = 'x2.1-flash',

  /**
   * The X2.2 realtime generation model.
   */
  x2_2 = 'x2.2',

  /**
   * The X2.2 Flash realtime generation model.
   */
  x2_2_flash = 'x2.2-flash',
}

/**
 * The generation canvas and local media constraints for a model.
 */
export interface RealtimeModelSpecification {

  /**
   * The display name of the generation model.
   */
  readonly displayName: string;

  /**
   * The supported frame dimensions and recommended frame rates.
   *
   * Camera dimensions must match an entry exactly. Images and external video retain their media
   * aspect ratio and use the closest generation canvas. An empty array allows variable canvas
   * dimensions, resolved using pixel limits and alignment.
   */
  readonly supportedVideoFormats: readonly RealtimeVideoFormat[];

  /**
   * The minimum local media and uplink pixel area.
   */
  readonly minimumInputPixels: number;

  /**
   * The maximum local media pixel area.
   */
  readonly maximumInputPixels: number;

  /**
   * The dimension alignment for variable generation canvases, in pixels.
   */
  readonly inputSizeAlignment: number;

  /**
   * The default local input frame rate, in fps.
   */
  readonly defaultFrameRate: number;

  /**
   * The model's default camera capture dimensions and frame rate.
   */
  readonly defaultCameraVideoFormat: RealtimeVideoFormat;
}

/**
 * The media constraints and default camera format shared by standard-resolution models.
 */
const standardSpecification: Omit<RealtimeModelSpecification, 'displayName'> =
  Object.freeze({
    supportedVideoFormats: Object.freeze([
      Object.freeze({ width: 1920, height: 1080, fps: 30 }),
      Object.freeze({ width: 1080, height: 1920, fps: 30 }),
      Object.freeze({ width: 1408, height: 1408, fps: 30 }),
      Object.freeze({ width: 1152, height: 1536, fps: 30 }),
      Object.freeze({ width: 1536, height: 1152, fps: 30 }),
    ]),
    minimumInputPixels: 200000,
    maximumInputPixels: 2100000,
    inputSizeAlignment: 32,
    defaultFrameRate: 30,
    defaultCameraVideoFormat: Object.freeze({
      width: 1080,
      height: 1920,
      fps: 30,
    }),
  });

/**
 * The media constraints and default camera format shared by Flash models.
 */
const flashSpecification: Omit<RealtimeModelSpecification, 'displayName'> =
  Object.freeze({
    supportedVideoFormats: Object.freeze([
      Object.freeze({ width: 704, height: 1280, fps: 30 }),
      Object.freeze({ width: 1280, height: 704, fps: 30 }),
      Object.freeze({ width: 960, height: 960, fps: 30 }),
      Object.freeze({ width: 1024, height: 768, fps: 30 }),
      Object.freeze({ width: 768, height: 1024, fps: 30 }),
    ]),
    minimumInputPixels: 200000,
    maximumInputPixels: 960 * 960,
    inputSizeAlignment: 32,
    defaultFrameRate: 30,
    defaultCameraVideoFormat: Object.freeze({
      width: 704,
      height: 1280,
      fps: 30,
    }),
  });

/**
 * The sizing constraints for supported generation models.
 */
export const realtimeModelSpecifications: Readonly<
  Record<RealtimeModel, RealtimeModelSpecification>
> = Object.freeze({
  [RealtimeModel.x2_1]: Object.freeze({
    ...standardSpecification,
    displayName: 'X2.1',
  }),
  [RealtimeModel.x2_1_flash]: Object.freeze({
    ...flashSpecification,
    displayName: 'X2.1-Flash',
  }),
  [RealtimeModel.x2_2]: Object.freeze({
    ...standardSpecification,
    displayName: 'X2.2',
  }),
  [RealtimeModel.x2_2_flash]: Object.freeze({
    ...flashSpecification,
    displayName: 'X2.2-Flash',
  }),
});

/**
 * The camera format for the default model.
 */
export const defaultCameraVideoFormat: RealtimeVideoFormat =
  realtimeModelSpecifications[RealtimeModel.x2_1].defaultCameraVideoFormat;
