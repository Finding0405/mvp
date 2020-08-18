import OTPInputView, { InputProps } from '@twotalltotems/react-native-otp-input'
import React, { useState } from 'react';
import { StyleSheet } from 'react-native';
import { colors, viewport } from '@styles/theme';


const otpPinCount = 6;

interface IProps extends InputProps{
    placeholder?: string;
    style?: Object;
    errorStyle?: Object;
    onCodeChange?: (code: string) => void;
    onCodeFilled?: (code: string) => void;
}



const OTPTextInput = (props: IProps) => {

    const { onCodeChange } = props;
    const [code, setCode] = useState('');
    

    const { pinCount, ...rest } = props;
    return (
        <OTPInputView  pinCount={6}
                       code={code}
                       onCodeChanged={code => {
                        setCode(code);
                        !!onCodeChange && onCodeChange(code);
                       }}
                       autoFocusOnLoad
                       style={styles.defaultContainerStyle}
                       codeInputFieldStyle={styles.defaultCodeInputFieldStyle}
                       codeInputHighlightStyle={styles.defaultCodeInputHighlightStyle}
                        onCodeFilled = {(code => {
                            console.log(`Code is ${code}, you are good to go!`)
                        })}
                       placeholderTextColor={colors.nblue.rizeBlue}
                       keyboardType={'number-pad'}
                        clearInputs={false}
                       {...rest}
                        />
    );
}

export default OTPTextInput;

export const styles = StyleSheet.create({

    defaultContainerStyle: {
        width: '80%', 
        height: 60,
        marginTop: 10,
        marginBottom: 10
    },
    defaultCodeInputFieldStyle: {
        width: Math.floor((viewport.width - 6*20)/6),
        height: 45,
        borderWidth: 0,
        marginLeft: 5,
        marginRight: 5,
        borderBottomWidth: 1,
        borderStyle: 'solid',
        borderBottomColor: colors.ngray.Gray,
        color: colors.nblue.rizeBlue,    
    },
    defaultCodeInputHighlightStyle: {
        borderColor: "#03DAC6",
    }
  });
