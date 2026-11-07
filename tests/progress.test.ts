import { mount } from '@vue/test-utils';
import { describe, expect, it } from 'vitest';

import { UProgress } from '../src';

describe('UProgress', () => {
  it('暴露进度语义', () => {
    const wrapper = mount(UProgress, { props: { value: 30, max: 60 } });
    const bar = wrapper.find('[role="progressbar"]');
    expect(bar.attributes('aria-valuenow')).toBe('30');
    expect(bar.attributes('aria-valuemax')).toBe('60');
  });

  it('显示百分比', () => {
    const wrapper = mount(UProgress, { props: { value: 25, showLabel: true } });
    expect(wrapper.text()).toContain('25%');
  });
});
