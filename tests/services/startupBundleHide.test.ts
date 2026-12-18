import { isStartupBundleHiddenForRoute } from '../../src/services/startupCatalog/builtinTool.js';

describe('isStartupBundleHiddenForRoute', () => {
  const old = process.env.STARTUP_BUNDLE_HIDE_ROUTES;
  afterEach(() => {
    if (old === undefined) delete process.env.STARTUP_BUNDLE_HIDE_ROUTES;
    else process.env.STARTUP_BUNDLE_HIDE_ROUTES = old;
  });

  it('shows the tool everywhere when unset', () => {
    delete process.env.STARTUP_BUNDLE_HIDE_ROUTES;
    expect(isStartupBundleHiddenForRoute('webtools')).toBe(false);
    expect(isStartupBundleHiddenForRoute(undefined)).toBe(false);
  });

  it('hides it on listed routes, including their smart route', () => {
    process.env.STARTUP_BUNDLE_HIDE_ROUTES = ' webtools , other ';
    expect(isStartupBundleHiddenForRoute('webtools')).toBe(true);
    expect(isStartupBundleHiddenForRoute('$smart/webtools')).toBe(true);
    expect(isStartupBundleHiddenForRoute('other')).toBe(true);
    expect(isStartupBundleHiddenForRoute('$smart')).toBe(false);
    expect(isStartupBundleHiddenForRoute('cowork')).toBe(false);
  });
});
