export const guard = async <T = void, E = void>(
  callback: () => T | Promise<T>,
  handler?: (error: Error) => E | Promise<E>,
): Promise<T | E | void> => {
  try {
    return await callback();
  } catch (error) {
    return handler?.(error as Error);
  }
};
