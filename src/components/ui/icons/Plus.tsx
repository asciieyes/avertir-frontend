import Svg, { Path, SvgProps } from 'react-native-svg'

export function IconPlus(props: SvgProps) {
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
            <Path d="M5 12h14M12 5v14" />
        </Svg>
    )
}
