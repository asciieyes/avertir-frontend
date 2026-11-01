import { StylesParameters, useStyles } from '@/ui-kit/utils/styles'
import { createContext, ReactNode, useContext, useEffect, useRef } from 'react'
import { Animated, Pressable, StyleSheet, View } from 'react-native'
import { AppText } from './AppText'

interface AppRadioButtonGroupProps {
    children: ReactNode
    selectedValue: string | null
    onSelectedValueChange: (newValue: string | null) => void
}

interface AppRadioButtonContextData {
    selectedValue: string | null
    onSelectedValueChange: (newValue: string | null) => void
}

const AppRadioButtonContext = createContext<AppRadioButtonContextData | undefined>(
    undefined,
)

export function AppRadioButtonGroup({
    children,
    selectedValue,
    onSelectedValueChange,
}: AppRadioButtonGroupProps) {
    const styles = useStyles(stylesheet)

    return (
        <AppRadioButtonContext value={{ selectedValue, onSelectedValueChange }}>
            <View style={styles.radioButtonGroup}>{children}</View>
        </AppRadioButtonContext>
    )
}

interface AppRadioButtonProps {
    children: ReactNode
    value: string | null
}

export function AppRadioButton({ children, value }: AppRadioButtonProps) {
    const styles = useStyles(stylesheet)

    const context = useContext(AppRadioButtonContext)
    if (!context) {
        throw new Error(
            'Radio button context is not available. Check that the AppRadioButton component is wrapped in AppRadioButtonGroup',
        )
    }

    const isSelected = context.selectedValue === value

    const scaleAnimation = useRef(new Animated.Value(0)).current

    function showSelectedIndicator() {
        Animated.timing(scaleAnimation, {
            toValue: 1,
            duration: 160,
            useNativeDriver: true,
        }).start()
    }
    function hideSelectedIndicator() {
        Animated.timing(scaleAnimation, {
            toValue: 0,
            duration: 160,
            useNativeDriver: true,
        }).start()
    }

    useEffect(() => {
        if (isSelected) {
            showSelectedIndicator()
        } else {
            hideSelectedIndicator()
        }
    }, [isSelected])

    function handlePress() {
        context?.onSelectedValueChange(value)
    }

    return (
        <Pressable
            style={styles.radioButtonContainer}
            onPress={handlePress}
            hitSlop={6}
        >
            <View
                style={{
                    ...styles.radioButton,
                    ...(isSelected ? styles.radioButtonSelected : {}),
                }}
            >
                <Animated.View
                    style={{
                        ...styles.radioButtonSelectedIndicator,
                        transform: [{ scale: scaleAnimation }],
                    }}
                ></Animated.View>
            </View>

            <AppText>{children}</AppText>
        </Pressable>
    )
}

const stylesheet = ({ theme }: StylesParameters) =>
    StyleSheet.create({
        radioButtonGroup: {
            gap: 16,
        },

        radioButtonContainer: {
            flexDirection: 'row',
            gap: 6,
        },

        radioButton: {
            borderRadius: 100,
            width: 18,
            height: 18,
            borderWidth: 0.6,
            borderColor: theme.colors.backgroundContrast,
            justifyContent: 'center',
            alignItems: 'center',
        },

        radioButtonSelected: {
            borderWidth: 1,
        },

        radioButtonSelectedIndicator: {
            borderRadius: 100,
            width: 12,
            height: 12,
            backgroundColor: theme.colors.backgroundContrast,
        },
    })
