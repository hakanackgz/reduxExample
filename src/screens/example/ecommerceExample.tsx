import React from 'react'
import { SafeAreaView, Text, StyleSheet, FlatList } from 'react-native'
import { RouteType } from '../routes/RouteType'
import Header from '../../components/ecoomerce/header'
import { useSelector } from 'react-redux'
import ProductItem from '../../components/ecoomerce/productItem'

type Props = RouteType<'ecommerceExample'>

const EcommerceExample: React.FC<Props> = ({ navigation, route }) => {
    const {products}=useSelector(state=>state.eccomerce)
    return (
        <SafeAreaView style={styles.container}>
            <Header/>
            <FlatList numColumns={2} data={products} renderItem={({item})=>
            <ProductItem product={item}/>
            }/>
        </SafeAreaView>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
})

export default EcommerceExample
