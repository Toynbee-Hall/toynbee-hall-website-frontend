import type { FieldOption } from './types';

/* A drop-down option shown as `label` and sent as `value`, so the site's wording can differ from the values a form service expects */
export const optionParts = (option: FieldOption) => (typeof option === 'string' ? { label: option, value: option } : option);
