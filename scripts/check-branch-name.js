const { execSync } = require('child_process');

const branchName = execSync('git rev-parse --abbrev-ref HEAD').toString().trim();
const validBranchRegex =
  /^(feature|bugfix|improvement|library|prerelease|release|hotfix)\/[a-z0-9._-]+$/;

const ignoreBranches = ['main', 'master', 'development', 'staging', 'production'];

if (!validBranchRegex.test(branchName) && !ignoreBranches.includes(branchName)) {
  console.error(
    `Invalid branch name. Branch names in this project must adhere to this contract: ${validBranchRegex.toString()}`
  );
  process.exit(1);
}
