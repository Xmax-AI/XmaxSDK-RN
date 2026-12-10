//
//  CameraFormat.ts
//  XmaxSDK
//
//  Author: 翁跃庭 (Yueting Weng)
//  GitHub: https://github.com/Xmax-AI/XmaxSDK-RN
//
//  Copyright (c) 2026 XMAX.AI PTE. LTD.
//

import { invalid } from '../../Foundation/Errors/XmaxError';
import { RealtimeCameraRatio } from '../../Service/Realtime/RealtimeCameraRatio';
import { realtimeModelSpecifications } from '../../Service/Realtime/RealtimeModel';
import type { RealtimeVideoFormat } from '../../Service/Realtime/RealtimeVideoFormat';
import type { MediaServicing } from '../../Service/Media/MediaServicing';

/**
 * Resolves a framing ratio to the model's closest supported canvas and default frame rate.
 *
 * @param ratio The requested camera framing ratio.
 * @param media The service defining the selected model's dimensions.
 * @returns The model-supported camera dimensions and default frame rate.
 * @throws A configuration error when the ratio is unsupported.
 */
export function resolveCameraFormat(
  ratio: RealtimeCameraRatio,
  media: MediaServicing,
): RealtimeVideoFormat {
  if (!Object.values(RealtimeCameraRatio).includes(ratio))
    throw invalid('Invalid camera ratio');

  const [width, height] = ratio.split(':').map(Number);
  const size = media.resolveGenerationSize({ width: width!, height: height! });
  return {
    ...size,
    fps: realtimeModelSpecifications[media.model].defaultFrameRate,
  };
}
