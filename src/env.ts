export function getEnvConfig() {

  /**
   * This checks if the user set an environment value. 
   * process.env contains system environment variables. 
   * ENV can be set in different OS:
   */

  // --------------------------------------------
  // 1) ENV variable (Windows/Mac/Linux/Docker)
  // Running from CMD or terminal with Windows
  // set ENV=local
  // npm test
  // Running using Windows Powershell
  // $env:ENV = "local"
  // npm test
  // Running on MAC or Linux
  // ENV=local npm test
  // With Docker we can pass any environment name like:
  // docker run --rm -e ENV=local playwright-fashionhub
  // --------------------------------------------
  const envVar = process.env.ENV;

  // --------------------------------------------
  // PRIORITY: cliArg > npmEnv > envVar > prod
  // Defaults to prod if no environment provided.
  // --------------------------------------------
  const finalEnv = (envVar || 'prod').toLowerCase();

  //Capturing all environment keys and values in TypeScript Type Record and storing in variable called map.
  const map: Record<string, string> = {
    local: 'http://localhost:4000/fashionhub/',
    staging: 'https://staging-env/fashionhub/',
    prod: 'https://pocketaces2.github.io/fashionhub/'
  };

  console.log(`✔ Environment selected: ${finalEnv}`);
  console.log(`✔ Base URL set to: ${map[finalEnv]}`);

  return {
    envName: finalEnv,
    baseURL: map[finalEnv] || map.prod
  };
}
