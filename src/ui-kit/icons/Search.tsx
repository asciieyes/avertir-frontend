import Svg, { Path } from 'react-native-svg'
import { IconProps } from './types'

export function IconSearch(props: IconProps) {
    return (
        <Svg
            width={18}
            height={18}
            fill="none"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            viewBox="0 0 18 18"
            {...props}
        >
            <Path d="M15.75 15.75L12.495 12.495" />
            <Path d="M14.25 8.25C14.25 11.5637 11.5637 14.25 8.25 14.25C4.93629 14.25 2.25 11.5637 2.25 8.25C2.25 4.93629 4.93629 2.25 8.25 2.25C11.5637 2.25 14.25 4.93629 14.25 8.25Z" />
        </Svg>
    )
}
