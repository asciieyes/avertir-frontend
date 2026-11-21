import { ReactNode, useState } from 'react'
import { ScrollView, StyleSheet } from 'react-native'

import { AppBottomSheet } from '@/ui-kit/AppBottomSheet'
import { useStyles, StylesParameters } from '@/ui-kit/utils/styles'

import { AppSelectOption } from './AppSelectOption'
import { AppSelectTrigger } from './AppSelectTrigger'

export interface AppSelectOptionItem<TValue extends string = string> {
    value: TValue
    label: string
}

interface AppSelectBaseProps<TValue extends string> {
    value: AppSelectOptionItem<TValue> | null
    placeholder: string
    isDisabled?: boolean
    beforeOptions?: ReactNode
    onValueChange: (newValue: AppSelectOptionItem<TValue>) => void
}

interface AppSelectDataDrivenProps<
    TValue extends string,
> extends AppSelectBaseProps<TValue> {
    options: AppSelectOptionItem<TValue>[]
}

interface AppSelectChildrenDrivenProps<
    TValue extends string,
> extends AppSelectBaseProps<TValue> {
    children: (
        onOptionPress: (option: AppSelectOptionItem<TValue>) => void,
    ) => ReactNode
}

type AppSelectProps<TValue extends string> =
    | AppSelectDataDrivenProps<TValue>
    | AppSelectChildrenDrivenProps<TValue>

export function AppSelect<TValue extends string = string>(
    props: AppSelectProps<TValue>,
) {
    const styles = useStyles(stylesheet)

    const { value, placeholder, isDisabled, beforeOptions, onValueChange } = props

    const [isOpen, setIsOpen] = useState(false)

    function handleOptionPress(option: AppSelectOptionItem<TValue>) {
        onValueChange(option)
        setIsOpen(false)
    }

    return (
        <>
            <AppSelectTrigger
                text={value?.label ?? null}
                placeholder={placeholder}
                isActive={isOpen}
                isDisabled={isDisabled}
                onPress={() => setIsOpen(true)}
            />

            <AppBottomSheet isOpen={isOpen} onClose={() => setIsOpen(false)}>
                {beforeOptions}

                <ScrollView
                    fadingEdgeLength={30}
                    contentContainerStyle={styles.optionsList}
                >
                    {'children' in props
                        ? props.children(handleOptionPress)
                        : props.options.map(option => (
                              <AppSelectOption
                                  key={option.value}
                                  label={option.label}
                                  isSelected={option.value === value?.value}
                                  onPress={() => handleOptionPress(option)}
                              />
                          ))}
                </ScrollView>
            </AppBottomSheet>
        </>
    )
}

const stylesheet = () =>
    StyleSheet.create({
        optionsList: {
            paddingBottom: 10,
        },
    })
