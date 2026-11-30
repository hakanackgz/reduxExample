import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { RouteType } from '../routes/RouteType';
import { ShoppingCart } from 'iconsax-react-nativejs';
import { useSelector } from 'react-redux';

type Props = RouteType<'Header'>;

const Header: React.FC<Props> = ({ navigation, route }) => {
  const {cart}=useSelector(state=>state.eccomerce)
  return (
    <View style={styles.container}>
      <Text style={{ fontSize: 30 }}> Ürünler </Text>
      <View>
        <View
          style={{
            backgroundColor: '#ff8a65',
            width: 22,
            justifyContent: 'center',
            height: 22,
            alignItems: 'center',
            borderRadius:100,
            position:"absolute",
            left:-10,
            top:-10,
            zIndex:99
          }}
        >
          <Text style={{color:"white",fontSize:14,fontWeight:"bold"}}>{cart.length}</Text>
        </View>
        <ShoppingCart size={35} variant='Bold'/>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 10,
  },
});

export default Header;
