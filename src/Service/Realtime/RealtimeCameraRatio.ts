//
//  RealtimeCameraRatio.ts
//  XmaxSDK
//
//  Author: 翁跃庭 (Yueting Weng)
//  GitHub: https://github.com/Xmax-AI/XmaxSDK-RN
//
//  Copyright (c) 2026 XMAX.AI PTE. LTD.
//

/**
 * A camera framing ratio resolved to the selected model's output dimensions.
 *
 * The model's supported dimensions may approximate the requested ratio.
 */
export enum RealtimeCameraRatio {

  /**
   * A 16:9 landscape frame.
   */
  ratio16_9 = '16:9',

  /**
   * A 9:16 portrait frame.
   */
  ratio9_16 = '9:16',

  /**
   * A 1:1 square frame.
   */
  ratio1_1 = '1:1',

  /**
   * A 3:4 portrait frame.
   */
  ratio3_4 = '3:4',

  /**
   * A 4:3 landscape frame.
   */
  ratio4_3 = '4:3',
}
