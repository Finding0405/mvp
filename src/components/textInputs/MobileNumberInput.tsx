import React from 'react';
import { Input, InputProps } from "react-native-elements";
import Icon from 'react-native-vector-icons/FontAwesome';

interface IProps extends InputProps  {

}

const MobileNumberInput = (props: IProps) => {

    const { ...rest } = props;
    return (
        <Input  
                placeholder='Enter Phone Number'
                leftIcon={    
                    <Icon
                        name='phone'
                        size={24}
                        color='black'
                    />
                }
                {...rest}
                />
    );
}

export default MobileNumberInput;
