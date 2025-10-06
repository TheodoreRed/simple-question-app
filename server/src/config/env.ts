function getEnv(name: string): string {
  const value = process.env[name];

  if (!value) {
    // Only skip in GitHub Actions builds
    if (process.env.GITHUB_ACTIONS === "true") {
      console.warn(`Skipping missing env var ${name} in GitHub Actions`);

      return "";
    }

    throw new Error(`Missing environment variable: ${name}`);
  }

  return value;
}

export const env = {
  SUPABASE_URL: getEnv("SUPABASE_URL"),
  SUPABASE_SERVICE_ROLE_KEY: getEnv("SUPABASE_SERVICE_ROLE_KEY"),
};
