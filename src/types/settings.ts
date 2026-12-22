import type {
  ImageAdjustmentSettings,
  PencilSettings,
  WoodSettings,
} from './image'

import type { GridSettings } from './grid'

export type ColorSettings = {
  colors: number
}

export type ZoomSettings = {
  zoom: number
}

export type EditorSettings = {
  mode: import('./app').Mode
  grid: GridSettings
  color: ColorSettings
  image: ImageAdjustmentSettings
  pencil: PencilSettings
  wood: WoodSettings
  zoom: ZoomSettings
}