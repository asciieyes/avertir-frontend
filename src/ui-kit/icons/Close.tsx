import Svg, { Path } from 'react-native-svg'
import { IconProps } from './types'

export function IconClose(props: IconProps) {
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
            <Path d="M18 6 6 18M6 6l12 12" />
        </Svg>
    )
}
