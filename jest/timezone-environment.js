'use strict'

/**
 * Adapted from https://github.com/jestjs/jest/issues/9264#issuecomment-1053662344
 */

import ReactNativeEnvironment from 'jest-expo/src/preset/nativeEnvironment.js'

const BASELINE_TIMEZONE = 'UTC'

class TimezoneEnvironment extends ReactNativeEnvironment {
    constructor(config, context) {
        super(config, context)

        this.originalTimezone = process.env.TZ
        process.env.TZ = BASELINE_TIMEZONE

        this.global.__setHostTimezone = timezone => {
            process.env.TZ = timezone
        }
    }

    async handleTestEvent(event) {
        if (event.name === 'test_done') {
            process.env.TZ = BASELINE_TIMEZONE
        }
    }

    async teardown() {
        if (this.originalTimezone === undefined) {
            delete process.env.TZ
        } else {
            process.env.TZ = this.originalTimezone
        }

        await super.teardown()
    }
}

export default TimezoneEnvironment
