import React from 'react';
import { Button, ButtonProps } from 'react-native-elements';
import Icon from 'react-native-vector-icons/FontAwesome';
import { StyleSheet } from 'react-native';
//import { theme } from '@styles/theme';


interface IProps extends ButtonProps{

}

const PrimaryButton = (props: IProps) => {

    const { title, onPress } = props;
    return (
        <Button title={title}
                type={'solid'}
                onPress={onPress}
                // buttonStyle={styles.buttonStyle}
                />
    );
}

export default PrimaryButton;





export const styles = StyleSheet.create({

    buttonStyle: {
        // width: 383,
        // height: 64,
        // fontFamily: theme.font.OpenSans,
        // fontSize: theme.fontSizes.f9,
        // fontWeight: "normal",
        // fontStyle: "normal",
        // letterSpacing: 0.53,
        // textAlign: "center",
        // color: "#f5f5f7"
    }
  });