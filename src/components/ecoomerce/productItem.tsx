import React from 'react'
import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native'
import { RouteType } from '../routes/RouteType'
import { useDispatch } from 'react-redux'
import { addToCart } from '../../store/actions/eccomerceActions'

type Props = RouteType<'productItem'>

const ProductItem: React.FC<Props> = ({product }) => {
    const dispatch=useDispatch()
    return (
        <View style={styles.container}>
            <Image source={{uri:product.image}} 
            style={{width:200,height:300,resizeMode:"cover",borderRadius:15}}
            />
            <Text numberOfLines={2} style={{ fontSize: 14,
                fontWeight:"700" ,marginVertical:10}}>{product.title}</Text>

                <Text numberOfLines={2} style={{ fontSize: 18,
                fontWeight:"bold" ,marginVertical:10,color:"#f47373"}}>{product.amount}</Text>
                <TouchableOpacity
                onPress={()=>dispatch(addToCart(product))}
                style={{
                    backgroundColor:"#f47373",
                    padding:10,
                    justifyContent:"center",
                    alignItems:"center",
                    borderRadius:10
                }}>
                    <Text style={{
                        color:"white",
                        fontWeight:"700"
                    }}>Sepete Ekle</Text>
                </TouchableOpacity>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        maxWidth:400,
        margin:2,
        padding:5,
        backgroundColor:"#f3f6f9ff",
        borderRadius:10,
        paddingVertical:30
    },
})

export default ProductItem
