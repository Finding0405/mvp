import React from 'react';
import { Input, InputProps } from "react-native-elements";
import Icon from 'react-native-vector-icons/FontAwesome';

interface IProps extends InputProps{
    placeholder?: string;
    style?: Object;
    errorStyle?: Object;


}

const MobileNumberInput = (props: IProps) => {

    const { ...rest } = props;
    return (
        <Input  {...rest}
                />
    );
}

export default MobileNumberInput;
