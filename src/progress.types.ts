/** 进度条尺寸。 */
export type ProgressSize = 'sm' | 'md' | 'lg';

/** 进度条语义。 */
export type ProgressVariant = 'primary' | 'success' | 'warning' | 'danger';

/** 进度条属性。 */
export interface Props {
  /**
   * 当前进度。
   * @default 0
   */
  value?: number;
  /**
   * 最大值。
   * @default 100
   */
  max?: number;
  /**
   * 尺寸。
   * @default 'md'
   */
  size?: ProgressSize;
  /**
   * 语义颜色。
   * @default 'primary'
   */
  variant?: ProgressVariant;
  /**
   * 是否显示百分比。
   * @default false
   */
  showLabel?: boolean;
  /** 可访问名称。 */
  label?: string;
}
