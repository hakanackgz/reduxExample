import React from 'react'
import { SafeAreaView, Text, StyleSheet, TouchableOpacity } from 'react-native'
import { RouteType } from '../routes/RouteType'
import APPCOLORS from '../../theme/colors'

type Props = RouteType<'customButton'>

const CustomButton: React.FC<Props> = (props) => {
    const {title}=props
    return (
        <TouchableOpacity {...props} style={styles.container}>
            <Text style={{ fontSize: 25 ,color:APPCOLORS.BLACK}}> {title} </Text>
        </TouchableOpacity>
    )
}
const styles = StyleSheet.create({
    container: {
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor:APPCOLORS.PRIMARY,
        padding:10,
        margin:10,
        borderRadius:10
    },
})

export default CustomButton
