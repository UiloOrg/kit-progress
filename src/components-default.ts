import type { Props as UProgressProps } from './UProgress.vue';
import type { UiloComponentDefault } from '@uilo/kit-config';

declare module '@uilo/kit-config' {
  interface UiloComponentDefaults {
    UProgress?: UiloComponentDefault<UProgressProps, object, object>;
  }
}
