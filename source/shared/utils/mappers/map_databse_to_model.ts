type DatabasePrimitives = string | number | bigint | Uint8Array | null;

export const map_database_to_model = <
  T extends DatabasePrimitives[],
  R extends Record<string, DatabasePrimitives>,
>(fields_map: (keyof R)[], database_data: T): R => {
  const mapped_model = {} as R;

  for (const field of fields_map) {
    mapped_model[field] = database_data.shift() as R[keyof R];
  }

  return mapped_model;
};
