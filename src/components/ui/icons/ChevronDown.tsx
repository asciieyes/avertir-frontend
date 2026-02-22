import Svg, { SvgProps, Path } from 'react-native-svg'

export function IconChevronDown(props: SvgProps) {
    return (
        <Svg width={18} height={18} fill="none" {...props}>
            <Path
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="m4.5 6.75 4.5 4.5 4.5-4.5"
            />
        </Svg>
    )
}
