/**
 * @file src/module.ts
 * @description This file contains the class CameraPlatform.
 * @author Luca Liguori
 * @created 2026-07-26
 * @version 1.0.0
 * @license Apache-2.0
 *
 * Copyright 2026, 2027, 2028 Luca Liguori.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *     http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */

import { spawn, type ChildProcess } from 'node:child_process';
import { createHash } from 'node:crypto';

import { MatterbridgeDynamicPlatform } from 'matterbridge';
import type { PlatformConfig, PlatformMatterbridge } from 'matterbridge';
import { hasFfmpeg, installFfmpeg } from 'matterbridge/behaviors';
import { Camera, closeWebRtcSessions } from 'matterbridge/devices/camera';
import type { AnsiLogger } from 'matterbridge/logger';
import { isDocker } from 'matterbridge/utils';

/** The configuration of a camera. */
export type CameraConfig = {
  /** The RTSP video URL. */
  videoSource: string;
  /** The RTSP audio URL. Empty for no audio. */
  audioSource?: string;
  /** Output resolution; auto follows the controller request. */
  videoResolution?: 'auto' | '1920x1080' | '1280x720' | '640x360' | '1280x960' | '640x480' | '320x240';
  /** Target video encoder bitrate in kbps (default 1000). */
  videoBitrate?: number;
  /** The play action button. */
  play?: boolean;
};

/** Configuration for the RTSP camera platform. */
export type CameraPlatformConfig = PlatformConfig & {
  autoInstallFfmpeg: boolean;
  cameras: Record<string, CameraConfig>;
};

/**
 * This is the standard interface for Matterbridge plugins.
 * Each plugin should export a default function that follows this signature.
 *
 * @param {PlatformMatterbridge} matterbridge - An instance of MatterBridge. This is the main interface for interacting with the MatterBridge system.
 * @param {AnsiLogger} log - An instance of AnsiLogger. This is used for logging messages in a format that can be displayed with ANSI color codes.
 * @param {CameraPlatformConfig} config - The platform configuration.
 * @returns {CameraPlatform} - An instance of the CameraPlatform. This is the main interface for interacting with the camera system.
 */
export default function initializePlugin(matterbridge: PlatformMatterbridge, log: AnsiLogger, config: CameraPlatformConfig): CameraPlatform {
  return new CameraPlatform(matterbridge, log, config);
}

/** Exposes configured RTSP cameras as Matter cameras. */
export class CameraPlatform extends MatterbridgeDynamicPlatform {
  /** The running ffplay processes by camera name. */
  private readonly players = new Map<string, ChildProcess>();

  constructor(
    matterbridge: PlatformMatterbridge,
    log: AnsiLogger,
    override config: CameraPlatformConfig,
  ) {
    super(matterbridge, log, config);

    // Verify that Matterbridge is the correct version
    if (typeof this.verifyMatterbridgeVersion !== 'function' || !this.verifyMatterbridgeVersion('3.11.9')) {
      throw new Error(`This plugin requires Matterbridge version >= "3.11.9". Please update Matterbridge to the latest version in the frontend.`);
    }

    this.log.info(`Initializing platform ${this.config.name}...`);

    // Normalize old config values to new ones
    this.config.autoInstallFfmpeg ??= true;
    this.config.cameras ??= {};
    this.config.debug ??= false;
    this.config.unregisterOnShutdown ??= false;
    for (const camera of Object.values(this.config.cameras)) {
      camera.videoResolution ??= 'auto';
      camera.videoBitrate ??= 1000;
    }

    this.log.info(`Platform ${this.config.name} initialized successfully`);
  }

  override async onStart(reason?: string): Promise<void> {
    this.log.info(`Starting platform ${this.config.name} with reason: ${reason ?? 'no reason provided'}...`);

    // Docker or another container (e.g. a dev container) only: install ffmpeg when it is missing
    if ((this.matterbridge.restartMode === 'docker' || isDocker()) && this.config.autoInstallFfmpeg && !hasFfmpeg()) {
      this.log.info('Installing ffmpeg...');
      this.wssSendSnackbarMessage('Installing ffmpeg...', 10, 'info');
      if (await installFfmpeg()) {
        const message = 'ffmpeg installed successfully';
        this.log.info(message);
        this.wssSendSnackbarMessage(message, 10, 'success');
      } else {
        const message = 'Failed to install ffmpeg: install it manually in the container';
        this.log.error(message);
        this.wssSendSnackbarMessage(message, 0, 'error');
      }
    }

    // Wait for the platform to fully load the select
    await this.ready;

    // Clear the select since we add all the devices
    await this.clearSelect();

    for (const [name, cameraConfig] of Object.entries(this.config.cameras)) {
      // The serial is CAMERA- plus the first 16 hex chars of the sha256 of the camera name: stable, unique and always 23 characters
      // Matter limits serialNumber and nodeLabel to 32 characters, so the name is truncated
      const serial = `CAMERA-${createHash('sha256').update(name).digest('hex').slice(0, 16)}`;
      // A source containing "test" is wired to the ffmpeg test source
      const testVideo = cameraConfig.videoSource.includes('test');
      const testAudio = !!cameraConfig.audioSource?.includes('test');
      if (testVideo) this.log.notice(`Camera ${name} uses the test video source`);
      if (testAudio) this.log.notice(`Camera ${name} uses the test audio source`);
      const camera = new Camera(name.slice(0, 32), serial, {
        privacy: true,
        watermark: false,
        osd: false,
        weriftOfferOptions: {
          offerVideo: true,
          offerAudio: !!cameraConfig.audioSource,
          videoSource: testVideo ? 'test' : 'rtsp',
          videoResolution: cameraConfig.videoResolution === 'auto' ? undefined : cameraConfig.videoResolution,
          videoBitrate: cameraConfig.videoBitrate ?? 1000,
          videoSourceDevice: testVideo ? undefined : cameraConfig.videoSource,
          audioSource: testAudio ? 'test' : cameraConfig.audioSource ? 'rtsp' : 'none',
          audioSourceDevice: testAudio || !cameraConfig.audioSource ? undefined : cameraConfig.audioSource,
        },
      });
      this.setSelectDevice(serial, name);
      if (this.validateDevice([name, serial])) await this.registerDevice(camera);
    }

    this.log.info(`Platform ${this.config.name} started successfully`);
  }

  override async onConfigure(): Promise<void> {
    await super.onConfigure();
    this.log.info(`Configuring platform ${this.config.name}...`);

    this.log.info(`Platform ${this.config.name} configured successfully`);
  }

  /**
   * Called when the plugin config has been updated.
   *
   * @param {PlatformConfig} config - The new plugin config.
   */
  // oxlint-disable-next-line typescript/require-await
  override async onConfigChanged(config: PlatformConfig): Promise<void> {
    this.log.info(`The config of platform ${config.name} has been changed`);
  }

  /**
   * Called when an action button defined in the plugin schema is pressed.
   *
   * @param {string} action - The action triggered by the button in the plugin config.
   * @param {string} [value] - The value of the field of the action button.
   * @param {string} [id] - The id of the schema associated with the action, i.e. `root_cameras_<name>_play`.
   * @param {PlatformConfig} [formData] - The current form data of the plugin config, including the changes not yet saved.
   */
  override async onAction(action: string, value?: string, id?: string, formData?: PlatformConfig): Promise<void> {
    this.log.info(`Received action ${action}${value ? ' with ' + value : ''}${id ? ' for schema ' + id : ''}`);
    if (action === 'installFfmpeg') {
      if (hasFfmpeg()) {
        this.wssSendSnackbarMessage('ffmpeg is already installed', 10, 'info');
        return;
      }
      this.log.info('Installing ffmpeg...');
      this.wssSendSnackbarMessage('Installing ffmpeg...', 10, 'info');
      if (await installFfmpeg()) {
        const message = 'ffmpeg installed successfully';
        this.log.info(message);
        this.wssSendSnackbarMessage(message, 10, 'success');
      } else {
        const message = 'Failed to install ffmpeg: requires Linux, root privileges or passwordless sudo, and apk or apt-get. See the logs for details.';
        this.log.error(message);
        this.wssSendSnackbarMessage(message, 0, 'error');
      }
      return;
    }
    if (action === 'play' && id) {
      const name = id.replace(/^root_cameras_/, '').replace(/_play$/, '');
      const cameras = (formData as Partial<CameraPlatformConfig> | undefined)?.cameras ?? this.config.cameras;
      const camera = cameras[name];
      if (camera) this.playCamera(name, camera);
      else this.log.error(`Cannot play camera ${name}: not found`);
    }
  }

  /**
   * Plays a camera in an ffplay window. A window already open for the same camera is closed first.
   *
   * @param {string} name - The name of the camera.
   * @param {CameraConfig} camera - The camera configuration.
   * @returns {ChildProcess | undefined} The ffplay process, or undefined if ffmpeg is not installed or the camera has no video source.
   */
  playCamera(name: string, camera: CameraConfig): ChildProcess | undefined {
    if (!hasFfmpeg()) {
      this.log.error(`Cannot play camera ${name}: ffmpeg is not installed`);
      return undefined;
    }
    if (!camera.videoSource) {
      this.log.error(`Cannot play camera ${name}: the video source is empty`);
      return undefined;
    }
    this.players.get(name)?.kill();
    this.log.info(`Playing camera ${name}...`);
    // ffplay supports one input; preview audio comes from the video URL.
    const player = spawn('ffplay', ['-rtsp_transport', 'tcp', '-i', camera.videoSource, ...(camera.audioSource ? [] : ['-an'])], { stdio: 'ignore' });
    player.on('error', (error) => this.log.error(`Player of camera ${name} failed: ${error.message}`));
    player.on('exit', (code) => {
      this.log.info(`Player of camera ${name} exited with code ${code}`);
      if (this.players.get(name) === player) this.players.delete(name);
    });
    this.players.set(name, player);
    return player;
  }

  override async onShutdown(reason?: string): Promise<void> {
    // Close the WebRTC sessions before super.onShutdown(), which clears the registered devices
    for (const device of this.getDevices()) await closeWebRtcSessions(device);
    await super.onShutdown(reason);
    this.log.info(`Shutting down platform ${this.config.name} with reason: ${reason ?? 'no reason provided'}...`);
    for (const player of this.players.values()) player.kill();
    this.players.clear();
    if (this.config.unregisterOnShutdown) await this.unregisterAllDevices();
    this.log.info(`Platform ${this.config.name} shut down successfully`);
  }
}
