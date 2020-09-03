import React from 'react';
import Icon from 'react-native-vector-icons/Ionicons';
import { StyleSheet } from 'react-native';
import { Header, HeaderProps } from 'react-native-elements';
import  { colors } from '@styles/theme';
import { useNavigation } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';

interface IProps extends HeaderProps{
    headerCenterTitle?: string;
    leftIconName?: string;
    rightIconName?: string;
    modalReference?: any;
    onLeftIconPressed?: () => void;
    onRightIconPressed?: () => void;
}

const ScreenHeader = (props: IProps) => {

    const { 
        leftComponent, 
        leftIconName, 
        centerComponent, 
        headerCenterTitle, 
        rightComponent, 
        rightIconName, 
        leftContainerStyle, 
        rightContainerStyle, 
        centerContainerStyle, 
        containerStyle, 
        placement, 
        onLeftIconPressed,
        onRightIconPressed,
        ...rest 
    } = props;

    const navigator = useNavigation();
    const leftIconPressed = () => {
        console.log("leftIconPressed", onLeftIconPressed, !!onLeftIconPressed);
        if(!!onLeftIconPressed)  
            onLeftIconPressed();
    };

    const rightIconPressed = () => {
        console.log("rightIconPressed");
        if(onRightIconPressed)
            onRightIconPressed();
        else
            navigator.goBack();
    }


    const headerLeftComponent = !!leftComponent ? leftComponent :  <Icon name={!!leftIconName ? leftIconName : 'chevron-back-outline'} size={24} color={colors.nblack.almostBlack} onPress={leftIconPressed}/>;

    const headerCenterComponent = !!centerComponent ? centerComponent : {text: headerCenterTitle, style: styles.defaultCenterTextStyle}

    const headerRightComponent = !!rightComponent ? rightComponent :  <Icon name={!!rightIconName ? rightIconName  : 'close-outline'} size={24} color={colors.nblack.almostBlack} onPress={rightIconPressed}/>;


    console.log("headerCenterComponent ", headerCenterComponent);


    return (

        <SafeAreaView>
        <Header leftComponent={headerLeftComponent}
                centerComponent={headerCenterComponent}
                rightComponent={headerRightComponent}
                leftContainerStyle={leftContainerStyle || styles.defaultLeftContainerStyle}
                rightContainerStyle={rightContainerStyle || styles.defaultRightContainerStyle}
                centerContainerStyle={centerContainerStyle || styles.defaultCenterContainerStyle}
                containerStyle={containerStyle || styles.defaultContainerStyle}
                placement={placement || 'center'}
                {...rest}
        />
      </SafeAreaView>

    );
}

export default ScreenHeader;


const styles = StyleSheet.create({

    defaultContainerStyle: {
        backgroundColor: colors.ngray.backgroundGray,
        width: '100%',
        height: 55, 
        paddingTop: 0,
        borderTopLeftRadius: 10,
        borderTopEndRadius: 10,
        // marginBottom: 48,
    },

    defaultCenterTextStyle: {
        height: 27,
        fontFamily: "OpenSans",
        fontSize: 20,
        fontWeight: "normal",
        fontStyle: "normal",
        letterSpacing: 0.44,
        textAlign: "center",
        color: colors.nblack.almostBlack,
    },
    defaultLeftComponentIconStyle: {
        width: 14,
        height: 25
    },

    defaultRightComponentIconStyle: {

    },

    defaultLeftContainerStyle: {
        flex:1,
    },
    defaultRightContainerStyle: {
        flex:1,
    },
    defaultCenterContainerStyle: {
        flex:5,
    }

  });