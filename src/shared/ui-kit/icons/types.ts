import { JSX } from "react";
import { StyleProp, TextStyle } from "react-native";
import { SvgProps } from "react-native-svg";

export interface IconProps extends SvgProps {
    style: StyleProp<TextStyle>;
}

export type IconComponent = (props: IconProps) => JSX.Element
