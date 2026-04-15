export default ({ config }) => ({
    ...config,
    extra: {
        isStorybookEnabled: process.env.STORYBOOK_ENABLED,
    },
})
