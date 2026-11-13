'use strict'

const ReactNativeEnvironment = require('jest-expo/src/preset/nativeEnvironment.js')

const BASELINE_TIMEZONE = 'UTC'

class TimezoneEnvironment extends ReactNativeEnvironment {
    constructor(config, context) {
        super(config, context)

        this.originalTimezone = process.env.TZ
        process.env.TZ = BASELINE_TIMEZONE

        // Sandboxed process.env is a copy, only the host process.env.TZ setter switches the timezone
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

module.exports = TimezoneEnvironment
module.exports.TestEnvironment = TimezoneEnvironment
