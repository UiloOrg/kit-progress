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

  it('夹紧越界值并支持格式化文本', () => {
    const wrapper = mount(UProgress, {
      props: { value: 80, max: 50, showLabel: true, format: (percent) => `${percent} 分` },
    });
    const bar = wrapper.find('[role="progressbar"]');
    expect(bar.attributes('aria-valuenow')).toBe('50');
    expect(bar.attributes('aria-valuetext')).toBe('100 分');
    expect(wrapper.text()).toContain('100 分');
  });

  it('不确定进度移除 valuenow 并标记 busy', () => {
    const wrapper = mount(UProgress, { props: { indeterminate: true } });
    const bar = wrapper.find('[role="progressbar"]');
    expect(bar.attributes('aria-valuenow')).toBeUndefined();
    expect(bar.attributes('aria-busy')).toBe('true');
    expect(wrapper.classes()).toContain('is-indeterminate');
  });

  it('支持条纹与流动条纹', () => {
    const wrapper = mount(UProgress, { props: { striped: true, stripedFlow: true } });
    expect(wrapper.classes()).toEqual(expect.arrayContaining(['is-striped', 'is-striped-flow']));
    expect(wrapper.find('.u-progress__bar').classes()).toEqual(
      expect.arrayContaining(['is-striped', 'is-striped-flow']),
    );
  });
});
