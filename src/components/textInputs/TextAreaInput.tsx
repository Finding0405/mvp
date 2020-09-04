import React, { useState } from 'react';
import { Input, InputProps } from "react-native-elements";
import Icon from 'react-native-vector-icons/FontAwesome';
import { StyleSheet } from 'react-native';
import { viewport } from '@styles/theme';

interface IProps extends InputProps{
    placeholder?: string;
    containerStyle?: Object;
    inputContainerStyle?: Object;
    errorStyle?: Object;
    getFinalValue: (inputValue: string) => void;
}

const TextAreaInput = (props: IProps) => {

    const { getFinalValue, inputContainerStyle } = props;

    const [inputValue, setInputValue] = useState<string>('');

    const { containerStyle, ...rest } = props;
    return (
        <Input  {...rest}
                containerStyle={[styles.defaultStyle, containerStyle]}
                inputContainerStyle={[styles.defaultInputContainerStyle, inputContainerStyle]}
                value={inputValue}
                onChangeText={(value) => setInputValue(value)}
                onEndEditing={() => getFinalValue(inputValue)}
                
                />
    );
}

export default TextAreaInput;

const styles = StyleSheet.create({

    defaultStyle: {
        width: viewport.width*0.8,
        minWidth: 0, 
    },
    defaultInputContainerStyle: {
        borderBottomWidth: 0
    }

});