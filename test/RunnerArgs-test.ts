import { parseRunnerArgs } from "../lib/RunnerArgs";

describe('CLI arguments', () => {
  it('disables verbose logging by default', () => {
    expect(parseRunnerArgs([]).verbose).toBe(false);
  });

  it('enables verbose logging with --verbose', () => {
    expect(parseRunnerArgs([ '--verbose' ]).verbose).toBe(true);
  });

  it('keeps the existing -v delay argument separate', () => {
    const args = parseRunnerArgs([ '-v', '100' ]);

    expect(args.verbose).toBe(false);
    expect(args.v).toBe(100);
  });
});
