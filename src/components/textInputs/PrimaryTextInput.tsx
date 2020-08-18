import React, { useState } from 'react';
import { Input, InputProps } from "react-native-elements";
import Icon from 'react-native-vector-icons/FontAwesome';
import { StyleSheet } from 'react-native';
import { viewport } from '@styles/theme';

interface IProps extends InputProps{
    placeholder?: string;
    style?: Object;
    errorStyle?: Object;
    getFinalMobileNumber: (inputValue: string) => void;
}

const MobileNumberInput = (props: IProps) => {

    const { getFinalMobileNumber } = props;

    const [inputValue, setInputValue] = useState<string>('');

    const { style, ...rest } = props;
    return (
        <Input  {...rest}
                style={[styles.defaultStyle, style]}
                value={inputValue}
                onChangeText={(value) => setInputValue(value)}
                onEndEditing={() => getFinalMobileNumber(inputValue)}
                
                />
    );
}

export default MobileNumberInput;

const styles = StyleSheet.create({

    defaultStyle: {
        width: viewport.width*0.8,
        marginLeft: 16,
        marginStart: 16
    }
});