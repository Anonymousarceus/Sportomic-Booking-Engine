export const overlapMap: Record<
  string,
  string[]
> = {
  "5v5-A": ["7v7-A"],

  "5v5-B": ["7v7-A", "7v7-B"],

  "5v5-C": ["7v7-B"],

  "7v7-A": ["5v5-A", "5v5-B"],

  "7v7-B": ["5v5-B", "5v5-C"],
};