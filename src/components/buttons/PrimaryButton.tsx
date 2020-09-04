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
                buttonStyle={styles.defaultButtonStyle}
                titleStyle={styles.defaulTtitleStyle}
                />
    );
}

export default PrimaryButton;





export const styles = StyleSheet.create({

    defaultButtonStyle: {

        width: viewport.width*0.925,
        height: 64,
        borderRadius: 20,
        shadowColor: "rgba(0, 0, 0, 0.5)",
        shadowOffset: {
          width: 0,
          height: 2
        },
        shadowRadius: 4,
        shadowOpacity: 1,

        marginTop: 8,
        marginBottom: 8,
    },
    defaulTtitleStyle: {
        fontFamily: "OpenSans",
        fontSize: 24,
        fontWeight: "normal",
        fontStyle: "normal",
        letterSpacing: 0.53,
        textAlign: "center",
        color: '#f5f5f7', //colors.nblue.rizeBlue,
    }

  });