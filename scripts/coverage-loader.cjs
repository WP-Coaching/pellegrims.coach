/* eslint-disable @typescript-eslint/no-require-imports */
const { createInstrumenter } = require("istanbul-lib-instrument");

module.exports = function instrument(source, inputSourceMap) {
  const instrumenter = createInstrumenter({
    esModules: true,
    produceSourceMap: true,
  });
  const code = instrumenter.instrumentSync(
    source,
    this.resourcePath,
    inputSourceMap
  );
  this.callback(null, code, instrumenter.lastSourceMap());
};
