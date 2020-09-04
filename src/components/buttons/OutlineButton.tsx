import React from 'react';
import { Button, ButtonProps } from 'react-native-elements';
import Icon from 'react-native-vector-icons/FontAwesome';
import { StyleSheet } from 'react-native';
import { colors, viewport } from '@styles/theme';


interface IProps extends ButtonProps{

}

const OutlineButton = (props: IProps) => {

    const { title, onPress, ...rest } = props;
    return (
        <Button {...rest}
                title={title}
                type={'solid'}
                onPress={onPress}
                buttonStyle={styles.defualtButtonStyle}
                titleStyle={styles.defaulTitleStyle}
                />
    );
}

export default OutlineButton;





export const styles = StyleSheet.create({

    defualtButtonStyle: {

        width: viewport.width*0.925,
        height: 64,

        borderRadius: 20,
        backgroundColor: colors.nWhite.offWhiteBG,
        shadowColor: "rgba(0, 0, 0, 0.5)",
        shadowOffset: {
          width: 0,
          height: 2
        },
        shadowRadius: 4,
        shadowOpacity: 1,
        borderStyle: "solid",
        borderWidth: 3,
        borderColor: colors.nblue.rizeBlue,

        marginTop: 8,
        marginBottom: 8,
    },
    defaulTitleStyle: {
      fontFamily: "OpenSans",
      fontSize: 24,
      fontWeight: "normal",
      fontStyle: "normal",
      letterSpacing: 0.53,
      textAlign: "center",
      color: colors.nblue.rizeBlue,
    }
  });