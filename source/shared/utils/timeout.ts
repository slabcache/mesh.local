export const timeout = (ms: number, fn: () => void): () => void => {
  const timeout = setTimeout(fn, ms);

  return () => clearTimeout(timeout);
};
