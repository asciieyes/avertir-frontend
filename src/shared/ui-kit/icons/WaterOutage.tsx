import Svg, { Path } from 'react-native-svg'
import { IconProps } from './types'

export function IconWaterOutage(props: IconProps) {
    return (
        <Svg
            width={20}
            height={20}
            viewBox="0 0 20 20"
            fill="none"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            {...props}
        >
            <Path d="M6.5 17C7.59396 18.094 8.45291 18.3333 10 18.3333C11.5471 18.3333 13.0308 17.7187 14.1248 16.6248C15.2188 15.5308 15.8333 14.0471 15.8333 12.5C15.8333 11.3101 15.4086 10.1626 14.559 9.11829" />
            <Path d="M4.50009 14.4437C4.2815 13.8252 4.16675 13.1685 4.16675 12.5C4.16675 10.8333 5.00008 9.25 6.66675 7.91667C8.33342 6.58333 9.58342 4.58333 10.0001 2.5C10.3161 4.08006 11.1115 5.61219 12.2044 6.8419" />
            <Path d="M2 18.5L17 4.5" stroke="#EA3A49" strokeWidth={1.3} />
        </Svg>
    )
}
