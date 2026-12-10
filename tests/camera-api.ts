import {
  XmaxClient,
  type XmaxCreditBalance,
  DefaultTrajectoryEffectRenderer,
  type TrajectoryEffectRendering,
  RealtimeModel,
  RealtimeMediaSource,
  RealtimeVideoEncoderPreference,
  realtimeModelSpecifications,
  CameraPosition,
  RealtimeCameraRatio,
  RealtimeQualityLevel,
  type RealtimeVideoFormat,
  VideoContentMode,
  type RealtimeMediaStream,
  type RealtimeState,
  type MediaSize,
  type XmaxRealtimeManaging,
  type RealtimeExternalVideoSource,
  type RealtimeExternalFrameSink,
  type RealtimeMediaFrameListener,
  XmaxRealtimeVideo,
  XmaxRealtimeDualVideo,
  type XmaxRealtimeVideoProps,
  type XmaxRealtimeDualVideoProps,
} from '../lib/typescript';
import { createElement } from 'react';
// @ts-expect-error The single-track component is named XmaxRealtimeVideo.
import { XmaxVideo } from '../lib/typescript';
// @ts-expect-error Camera presets are replaced by model-resolved framing ratios.
import { RealtimeCameraPreset } from '../lib/typescript';

// Compile the emitted consumer declarations, including negative calls. Never executed.
export async function creditBalanceContract(client: XmaxClient) {
  const balance: XmaxCreditBalance = await client.getCreditBalance();
  const credits: number = balance.currentBalance;
  // @ts-expect-error Server balances are read-only snapshots.
  balance.currentBalance = 0;
  return credits;
}

export async function cameraContract(client: XmaxClient) {
  const output: RealtimeMediaFrameListener = { nativeHandle: 'native-consumer' };
  const mediaOutput = client.createRealtimeManager({ model: RealtimeModel.x2_1 });
  await mediaOutput.setRemoteMediaFrameListener(output);
  await mediaOutput.setRemoteMediaFrameListener(null);
  // @ts-expect-error Raw frame callbacks belong to native Swift or Kotlin consumers.
  await mediaOutput.setRemoteMediaFrameListener(() => {});
  // @ts-expect-error Public clients route services through environment rather than an API URL override.
  new XmaxClient({ apiKey: 'fixture', baseURL: 'https://example.com' });
  const bucket: readonly MediaSize[] = realtimeModelSpecifications[RealtimeModel.x2_1].supportedVideoFormats;
  // @ts-expect-error Model buckets cannot be changed by callers.
  bucket.push({ width: 640, height: 480 });
  const pro: XmaxRealtimeManaging = client.createRealtimeManager({
    model: RealtimeModel.x2_2,
  });
  client.createMediaService(RealtimeModel.x2_2);
  await pro.close();

  const preview: XmaxRealtimeManaging = client.createRealtimeManager({
    model: RealtimeModel.x2_2_flash,
  });
  client.createMediaService(RealtimeModel.x2_2_flash);
  await preview.createLocalCameraStream({ videoFormat: RealtimeCameraRatio.ratio9_16 });
  await preview.updateCameraFormat(RealtimeCameraRatio.ratio16_9);
  await preview.close();

  const manager: XmaxRealtimeManaging = client.createRealtimeManager({
    model: RealtimeModel.x2_1,
  });
  const size: MediaSize = client
    .createMediaService(RealtimeModel.x2_1)
    .resolveMediaSize({ width: 1080, height: 1920 }, RealtimeMediaSource.camera);
  const local = await manager.createLocalCameraStream({
    position: CameraPosition.front,
    videoFormat: { ...size, fps: 30, minimumBitrate: 0, maximumBitrate: 3000,
      encoderPreference: RealtimeVideoEncoderPreference.maintainFramerate },
    useMicrophone: false,
  });
  const format: RealtimeVideoFormat | null = manager.currentCameraFormat;
  const selectedModel: RealtimeModel = manager.configuration.model;
  // @ts-expect-error The manager exposes configuration.
  manager.options;
  // @ts-expect-error Read the resolved camera dimensions from currentCameraFormat.
  manager.currentCameraPreset;
  // @ts-expect-error The resolved camera format property is named currentCameraFormat.
  manager.currentCameraVideoFormat;
  // @ts-expect-error Capture ratios are passed through videoFormat.
  await manager.createLocalCameraStream({ preset: '1080x1920' });
  // @ts-expect-error Resolution strings are not framing ratios.
  await manager.updateCameraFormat('1080x1920');
  const level: RealtimeQualityLevel | null = manager.uplinkQualityLevel;
  await manager.updateCameraFormat(RealtimeCameraRatio.ratio1_1);
  await manager.updateCameraFormat({ width: 1080, height: 1920, fps: 30 });
  await manager.setUplinkQualityLevel(RealtimeQualityLevel.l1);
  await manager.setDownlinkQualityLevel(RealtimeQualityLevel.l3);
  // @ts-expect-error Quality levels are limited to the declared enum values.
  await manager.setUplinkQualityLevel(6);
  void [format, selectedModel, level];
  const connected: RealtimeMediaStream = await manager.connect({
    localStream: local,
  });
  const generated: RealtimeMediaStream = await manager.startGeneration({
    localStream: local,
    context: { prompt: '水彩' },
    faceRestoration: true,
  });
  const updated: void = await manager.startGeneration({
    context: { prompt: '油画', referencePath: null },
  });
  const state: RealtimeState = manager.currentState;
  const sessionID: string | null = state.sessionID;
  const taskID: string | null = state.taskID;
  const renderer: TrajectoryEffectRendering = new DefaultTrajectoryEffectRenderer();
  const video: XmaxRealtimeVideoProps = {
    isInteractionEnabled: true,
    trajectoryRenderer: renderer,
    track: local.videoTrack,
    videoContentMode: VideoContentMode.fit,
  };
  const realtimeVideo: XmaxRealtimeDualVideoProps = {
    remoteVideoFadeInDuration: 0,
    isInteractionEnabled: false,
    trajectoryRenderer: null,
    localTrack: local.videoTrack,
    remoteTrack: connected.videoTrack,
  };
  createElement(XmaxRealtimeVideo, video);
  createElement(XmaxRealtimeDualVideo, realtimeVideo);
  const invalidSingle: XmaxRealtimeVideoProps = {
    // @ts-expect-error Single-track views accept track rather than localTrack/remoteTrack.
    localTrack: local.videoTrack,
  };
  const invalidDual: XmaxRealtimeDualVideoProps = {
    // @ts-expect-error Dual-track views accept localTrack and remoteTrack rather than track.
    track: local.videoTrack,
  };
  void [invalidSingle, invalidDual];
  await manager.setStateListener(() => {});
  await manager.setStateListener(null);
  // @ts-expect-error Errors are delivered by state.reason or rejected operations.
  await manager.setErrorListener(null);
  // @ts-expect-error Preview readiness is represented by Ready.
  await manager.setCameraPreviewReadyListener(null);
  await manager.setUplinkVideoStatisticsListener(statistics => {
    const width: number | null | undefined = statistics?.width;
    void width;
  });
  await manager.setDownlinkVideoStatisticsListener(null);
  await manager.setNetworkQualityListener(null);
  await manager.setPerformanceAlarmListener(null);
  await manager.setLocalAudioVolume(0);
  await manager.setRemoteAudioVolume(1);
  await manager.switchCamera();
  await manager.disconnect();
  await manager.stopLocalCameraStream();
  await manager.close();
  // @ts-expect-error No old renamed API.
  manager.getState();
  // @ts-expect-error IDs retain iOS spelling.
  state.sessionId;
  // @ts-expect-error No local video input in this SDK.
  manager.createLocalVideoStream({ fileURL: 'file:///video.mp4' });
  const image: RealtimeMediaStream = await manager.createLocalImageStream({ fileURL: 'file:///image.jpg', videoFormat: null });
  await manager.stopLocalImageStream();
  void image;
  // @ts-expect-error Image input requires a fileURL.
  manager.createLocalImageStream({ uri: 'file:///image.jpg' });
  const source: RealtimeExternalVideoSource = {
    videoFormat: { width: 1280, height: 720, fps: 30 },
    hasAudio: true,
    async start(sink: RealtimeExternalFrameSink) {
      const handle: string = sink.nativeHandle;
      const active: boolean = sink.isRequestingFrames;
      const width: number = sink.videoFormat.width;
      void [handle, active, width];
    },
    async stop() {},
  };
  const external: RealtimeMediaStream = await manager.createExternalVideoStream(source);
  await manager.stopExternalVideoStream();
  void external;
  const storage = client.createStorageManager();
  const uploaded = await storage.uploadImage({fileURL: 'file:///tmp/example.png', progress: p => { const n: number | null = p.fractionCompleted; return n; }});
  const downloaded = await storage.downloadImage({remoteURL: uploaded.url, destinationURL: 'file:///tmp/result.png'});
  const savedFileURL: string = downloaded.fileURL;
  void savedFileURL;
  // @ts-expect-error No interpolation.
  manager.setFrameInterpolationEnabled(true);
  // @ts-expect-error Context-only overload returns void.
  const wrongReturn: RealtimeMediaStream = await manager.startGeneration({
    context: { prompt: '水彩' },
  });
  // @ts-expect-error Public state is readonly.
  state.taskID = 'changed';
  return {
    generated,
    updated,
    sessionID,
    taskID,
    video,
    realtimeVideo,
    wrongReturn,
  };
}

// @ts-expect-error Severity is no longer part of the public error interface.
import type { XmaxErrorSeverity } from '../src';
// @ts-expect-error Separate error listeners were removed.
import type { RealtimeErrorListener } from '../src';
// @ts-expect-error Preview readiness uses the state listener.
import type { RealtimeCameraPreviewReadyListener } from '../src';

async function stateErrors(manager: import('../src').XmaxRealtimeManaging) {
  await manager.setStateListener(state => {
    if (state.reason?.type === 'failure') {
      const error: import('../src').XmaxError = state.reason.error;
      // @ts-expect-error Errors no longer expose severity.
      error.severity;
    }
  });
  await manager.disconnect({ reason: { type: 'orientationChanged' } });
}
void stateErrors;

async function cancellableOperations(manager: import('../src').XmaxRealtimeManaging, localStream: import('../src').RealtimeMediaStream) {
  const controller = new AbortController();
  const options: import('../src').RealtimeOperationOptions = { signal: controller.signal };
  await manager.createLocalCameraStream(options);
  await manager.createLocalImageStream({ fileURL: 'file:///image.jpg', ...options });
  await manager.connect({ localStream, ...options });
  const remote: import('../src').RealtimeMediaStream = await manager.startGeneration({ localStream, context: { prompt: 'test' }, ...options });
  await manager.startGeneration({ context: { prompt: 'updated' }, ...options });
  await manager.switchCamera(options);
  await manager.stopLocalCameraStream(options);
  await manager.stopLocalImageStream(options);
  controller.abort();
  return remote;
}
void cancellableOperations;

export function realtimeConfigurationContract(client: XmaxClient) {
  // Adaptive quality remains optional and model selection is independent of service routing.
  client.createRealtimeManager({
    model: RealtimeModel.x2_1,
    isAdaptiveQualityEnabled: false,
  });
  // @ts-expect-error The retired model is not part of the current SDK contract.
  RealtimeModel.x2_1_1_preview_cn;
  // @ts-expect-error The retired model is not part of the current SDK contract.
  RealtimeModel.x2_1_1_preview_us;
  client.createRealtimeManager({
    model: RealtimeModel.x2_1,
    // @ts-expect-error Adaptive quality accepts only a Boolean value.
    isAdaptiveQualityEnabled: 'false',
  });
}

export async function encodedMemoryContract(client: XmaxClient) {
  const realtime = client.createRealtimeManager({ model: RealtimeModel.x2_1 });
  const bytes = new Uint8Array([255, 216, 255]);
  await realtime.createLocalImageStream({ imageData: bytes });
  // @ts-expect-error A memory source cannot be combined with a file URL.
  await realtime.createLocalImageStream({ imageData: bytes, fileURL: 'file:///tmp/image.jpg' });
  // @ts-expect-error One source must be provided.
  await realtime.createLocalImageStream({});
  const storage = client.createStorageManager();
  await storage.uploadImage({ data: bytes, fileName: 'image.jpg', contentType: 'image/jpeg' });
  await storage.uploadImageWithSafetyCheck({ data: bytes, fileName: 'image.jpg', contentType: 'image/jpeg' });
  await storage.uploadVideo({ data: bytes, fileName: 'video.mp4', contentType: 'video/mp4' });
  // @ts-expect-error Memory uploads require a filename and MIME type.
  await storage.uploadImage({ data: bytes });
  // @ts-expect-error A memory source cannot be combined with a file URL.
  await storage.uploadImage({ data: bytes, fileName: 'image.jpg', contentType: 'image/jpeg', fileURL: 'file:///tmp/image.jpg' });
}
