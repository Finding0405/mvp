import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, TouchableOpacity } from 'react-native';
import { viewport, colors } from '@styles/theme';
import DateTimePickerModal from "react-native-modal-datetime-picker";


/**
 * Date and time picker component
 * @author Akshay Ambaliya
 * @param value - date object as default value
 * @param mode - mode of picker ['date' | 'time']
 * @callback onChange - date change event
 */
interface IProps {
    isVisible: boolean;
    value?: Date,
    mode?: string,
    minimumDate?: Date
    maximumDate?: Date
    onChange: (string) => void
}


export default function DatePicker(props: IProps): React.ReactElement {
    const {
        isVisible = false,
        value = new Date(),
        mode = "datetime",
        minimumDate,
        maximumDate,
        onChange
    } = props;

    const [isDatePickerVisible, setDatePickerVisibility] = useState(isVisible);

    const hideDatePicker = () => {
        setDatePickerVisibility(false);
    }

    const handleConfirm = (date) => {
        onChange(date)
        hideDatePicker();
    }
    useEffect(()=>{
        setDatePickerVisibility(isVisible)
    },[isVisible])
    return (
        <DateTimePickerModal
            minimumDate={minimumDate}
            maximumDate={maximumDate}
            isVisible={isDatePickerVisible}
            value={value}
            mode={'datetime'}
            onConfirm={handleConfirm}
            onCancel={hideDatePicker}
        />
    );
}

const styles = StyleSheet.create({
    container: {
        width: viewport.width * 0.84,
        height: viewport.width * 0.133,
        backgroundColor: colors.reddishOrange,
        alignItems: 'center',
        justifyContent: 'center',
        elevation: 5,
    },
    textStyles: {
        fontFamily: 'OpenSans-Bold',
        fontSize: 15,
        lineHeight: 20,
        color: colors.white,
        textAlign: 'center',
    },
});
