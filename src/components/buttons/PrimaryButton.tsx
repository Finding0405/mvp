import React from 'react';
import { Button, ButtonProps } from 'react-native-elements';
import Icon from 'react-native-vector-icons/FontAwesome';
import { StyleSheet } from 'react-native';
import { colors, viewport } from '@styles/theme';


interface IProps extends ButtonProps{

}

const PrimaryButton = (props: IProps) => {

    const { title, onPress, ...rest } = props;
    return (
        <Button {...rest}
                title={title}
                type={'solid'}
                onPress={onPress}
                buttonStyle={styles.buttonStyle}
                />
    );
}

export default PrimaryButton;





export const styles = StyleSheet.create({

    buttonStyle: {
        maxWidth: viewport.width*0.922,
        height: 64,
        fontFamily: "OpenSans",
        fontSize: 24,
        fontWeight: "normal",
        fontStyle: "normal",
        letterSpacing: 0.53,
        textAlign: "center",
        color: colors.nblue.rizeBlue,
    }
  });