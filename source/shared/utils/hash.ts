const generate_salt = (): string => {
  const bytes = new Uint8Array(32);
  crypto.getRandomValues(bytes);
  return Array.from(bytes)
    .map((byte) => byte.toString(16).padStart(2, '0'))
    .join('');
};

const digest = async (salt: string, password: string): Promise<string> => {
  const data = new TextEncoder().encode(salt + password);
  const bytes = await crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(bytes))
    .map((byte) => byte.toString(16).padStart(2, '0'))
    .join('');
};

export const generate_hash = async (
  password: string,
): Promise<{ hash: string; salt: string }> => {
  const salt = generate_salt();
  return { hash: await digest(salt, password), salt };
};

export const compare_passwords = async (
  password: string,
  salt: string,
  hash: string,
): Promise<boolean> => (await digest(salt, password)) === hash;
