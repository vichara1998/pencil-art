export type ImageSource = HTMLImageElement | null

export type ImageDimensions = {
  width: number
  height: number
}

export type ImageAdjustmentSettings = {
  brightness: number
  contrast: number
}

export type PencilSettings = {
  sensitivity: number
  thickness: number
  darkness: number
  color: string
  paperBrightness: number
}

export type WoodSettings = {
  shading: number
  darkness: number
}