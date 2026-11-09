import Svg, { Path } from 'react-native-svg'
import { IconProps } from './types'

export function IconChevronDown(props: IconProps) {
    return (
        <Svg
            width={18}
            height={18}
            fill="none"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            viewBox="0 0 18 18"
            {...props}
        >
            <Path d="M4.5 6.75 9 11.25l4.5-4.5" />
        </Svg>
    )
}
