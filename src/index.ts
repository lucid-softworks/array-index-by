export type IndexKeySelector<TValue, TKey> = (
  value: TValue,
  index: number,
  values: readonly TValue[],
) => TKey;

/**
 * Indexes values in a `Map`; later values replace earlier duplicate keys.
 */
export function indexBy<TValue, TKey>(
  values: readonly TValue[],
  selectKey: IndexKeySelector<TValue, TKey>,
): Map<TKey, TValue> {
  const index = new Map<TKey, TValue>();

  values.forEach((value, valueIndex) => {
    index.set(selectKey(value, valueIndex, values), value);
  });

  return index;
}
