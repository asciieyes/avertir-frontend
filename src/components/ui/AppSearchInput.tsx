import { StylesParameters, useStyles } from '@/utils/styles'
import { Animated, Pressable, StyleSheet, Text, View } from 'react-native'
import { AppTextInput } from '@/components/ui/AppTextInput'
import { AppText } from './AppText'
import { useRef } from 'react'

export interface AppSearchInputValue {
    label: string
    value: string
}

export interface AppSearchInputProps {
    searchResults: AppSearchInputValue[]
    value: string
    onSearchQueryChange: (newQuery: string) => void
}

export function AppSearchInput({
    searchResults,
    value,
    onSearchQueryChange,
}: AppSearchInputProps) {
    const fadeAnimationOpacity = useRef(new Animated.Value(0)).current

    function hideResultsList() {
        Animated.timing(fadeAnimationOpacity, {
            toValue: 0,
            duration: 200,
            useNativeDriver: true,
        }).start()
    }

    function showResultsList() {
        Animated.timing(fadeAnimationOpacity, {
            toValue: 1,
            duration: 200,
            useNativeDriver: true,
        }).start()
    }

    const styles = useStyles(stylesheet)

    return (
        <View style={styles.container}>
            <AppTextInput
                value={value}
                onChangeText={onSearchQueryChange}
                onFocus={showResultsList}
                onBlur={hideResultsList}
            />

            <Animated.View
                style={{
                    ...styles.resultsList,
                    opacity: fadeAnimationOpacity,
                }}
            >
                {searchResults.map(searchResult => (
                    <Pressable key={searchResult.value}>
                        <Animated.View
                            style={{
                                ...styles.resultItem,
                                transform: [
                                    {
                                        scale: fadeAnimationOpacity.interpolate({
                                            inputRange: [0, 1],
                                            outputRange: [0.9, 1],
                                        }),
                                    },
                                ],
                            }}
                        >
                            <AppText>
                                <Text style={styles.resultItemTitle}>
                                    {searchResult.label}
                                </Text>
                            </AppText>
                        </Animated.View>
                    </Pressable>
                ))}
            </Animated.View>
        </View>
    )
}

const stylesheet = ({ theme }: StylesParameters) =>
    StyleSheet.create({
        container: {
            position: 'relative',
        },

        resultsList: {
            position: 'absolute',
            bottom: -7,
            transform: 'translateY(100%)',
            left: 0,
            width: '100%',
            display: 'flex',
            gap: 5,
            pointerEvents: 'none',
        },

        resultsListShown: {
            pointerEvents: 'auto',
        },

        resultItem: {
            borderRadius: 12,
            padding: 12,
            backgroundColor: theme.colors.textPrimary,
            boxShadow: `1px 2px 0px ${theme.colors.brandPrimary}`,
        },

        resultItemTitle: {
            color: theme.colors.textPrimaryInverse,
            fontSize: 12,
        },
    })
