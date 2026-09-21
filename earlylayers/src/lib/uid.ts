// Build-time counter so repeated inline SVGs on one page get unique gradient ids.
let n = 0;
export const uid = (prefix: string) => `${prefix}-${++n}`;
