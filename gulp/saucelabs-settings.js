const CHROMIUM_ARGS = ['--disable-features=DeprecateUnload,DeprecateUnloadByBucket'];

// NOTE: qunit-harness 1.5.2 (webdriver 7) rejects vendor keys, such as 'goog:chromeOptions',
// next to the legacy keys it adds itself (name, build, tunnelIdentifier), so the keys without a prefix are used
const CLIENT_TESTS_BROWSERS = [
    {
        platform:    'Windows 10',
        browserName: 'MicrosoftEdge',
        edgeOptions: { args: CHROMIUM_ARGS },
    },
    // NOTE: a temporary entry to check whether the 'chromeOptions' key works in Edge
    {
        platform:      'Windows 11',
        browserName:   'MicrosoftEdge',
        chromeOptions: { args: CHROMIUM_ARGS },
    },
    {
        platform:      'Windows 10',
        browserName:   'chrome',
        chromeOptions: { args: CHROMIUM_ARGS },
    },
    {
        platform:    'Windows 10',
        browserName: 'firefox',
    },
    {
        browserName: 'safari',
        platform:    'macOS 11.00',
        version:     '14',
    },
    {
        browserName: 'safari',
        platform:    'macOS 12',
        version:     '15',
    },
    {
        browserName:     'Safari',
        platformName:    'iOS',
        platformVersion: '15.4',
        deviceName:      'iPhone 11 Simulator',
    },
    {
        deviceName:      'Android GoogleAPI Emulator',
        browserName:     'Chrome',
        platformVersion: '7.1',
        platformName:    'Android',
    },
];

const SAUCELABS_SETTINGS = {
    username:  process.env.SAUCE_USERNAME,
    accessKey: process.env.SAUCE_ACCESS_KEY,
    build:     process.env.TRAVIS_JOB_ID || '',
    tags:      [process.env.TRAVIS_BRANCH || 'master'],
    browsers:  CLIENT_TESTS_BROWSERS,
    name:      'testcafe-hammerhead client tests',
    timeout:   720,
};

module.exports = SAUCELABS_SETTINGS;
