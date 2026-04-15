import Svg, { Path, SvgProps } from 'react-native-svg'

export function IconLoader(props: SvgProps) {
    return (
        <Svg
            width={24}
            height={24}
            fill="none"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            viewBox="0 0 24 24"
            {...props}
        >
            <Path d="M21 12a9 9 0 1 1-6.219-8.56" />
        </Svg>
    )
}
