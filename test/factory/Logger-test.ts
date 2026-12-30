import { logger, setInfoLoggingEnabled } from "../../lib/factory/Logger";

describe('logger info output', () => {
  afterEach(() => setInfoLoggingEnabled(false));

  it('is disabled by default', () => {
    expect(logger.isLevelEnabled('info')).toBe(false);
    expect(logger.isLevelEnabled('warn')).toBe(true);
  });

  it('can be enabled for verbose CLI output', () => {
    setInfoLoggingEnabled(true);

    expect(logger.isLevelEnabled('info')).toBe(true);
  });
});
