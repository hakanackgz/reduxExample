import React from 'react';
import { SafeAreaView, Text, StyleSheet, View } from 'react-native';
import CustomButton from '../../components/ui/customButton';
import CustomInput from '../../components/ui/customInput';
import APPCOLORS from '../../theme/colors';
import { useDispatch } from 'react-redux';
import { loginUser } from '../../store/actions/authActions';

const Login: React.FC = () => {
    const dispatch=useDispatch()
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.screen}>
        <CustomInput label="Email" placeholder="Enter your email" />
        <CustomInput label="Password" placeholder="Enter your password" />
        <CustomButton title="Login" onPress={()=>dispatch(loginUser())} />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  screen: {
    flex: 1,
    backgroundColor: APPCOLORS.WHITE,
  },
});

export default Login;
