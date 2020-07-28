const semver = require ('semver');
const { engines } = require ('../package');

const requiredNodeVer = engines.node;
const nodeVer = process.version;

if (!semver.satisfies(nodeVer, requiredNodeVer)) {
  throw new Error(`Node version ${requiredNodeVer} is required for the project. Current node version is ${nodeVer}.`);
}
