const YAML = require('yamljs');
const path = require('path');

const definitions = YAML.load(path.join(__dirname, 'definitions.yaml'));
const paths = YAML.load(path.join(__dirname, 'paths.yaml'));

module.exports = {
  definitions: definitions.components.schemas,
  paths: paths.paths,
};
