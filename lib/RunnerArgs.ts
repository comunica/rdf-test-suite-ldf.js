import minimist from 'minimist';

export function parseRunnerArgs(argv: string[]) {
  return minimist(argv, { boolean: [ 'verbose' ] });
}
