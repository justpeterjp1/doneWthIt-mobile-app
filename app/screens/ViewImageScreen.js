import { Image, StyleSheet, View } from 'react-native';

import cart from '../assets/cart.jpg'
import colors from '../config/colors.js'

function ViewImageScreen() {
    return (
        <View style={styles.container}>
            <View style={styles.closeIcon}></View>
            <View style={styles.deleteIcon}></View>
            <Image 
            resizeMode='contain'
            source={cart}
            style={styles.image}
             />
        </View>
    );
}

const styles = StyleSheet.create({
    closeIcon: {
        width: 60,
        height: 60,
        backgroundColor: colors.primary,
         position: 'absolute',
        top: 50,
        left: 50,
        borderRadius: 10,
    },
    deleteIcon: {
        width: 60,
        height: 60,
        backgroundColor: colors.secondary,
        position: "absolute",
         top: 50,
        right: 50, 
        borderRadius: 10,      
    },
    container: {
        backgroundColor: colors.black,
        flex: 1,
    },
    image: {
        width: '100%',
        height: '100%',
    }
})  

export default ViewImageScreen;