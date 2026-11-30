import React from 'react';
import { SafeAreaView, Text, StyleSheet, View, TextInput } from 'react-native';
import { RouteType } from '../routes/RouteType';

type Props = RouteType<'customInput'>;

const CustomInput: React.FC<Props> = (props) => {
    const { label } =props
  return (
    <View style={styles.container}>
      <Text>{label}</Text>
      <TextInput {...props} style={styles.textInput} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    margin: 10,
  },
  textInput: {
    padding: 10,
    borderWidth: 1,
    marginVertical: 10,
    paddingVertical: 15,
    fontSize: 18,
    borderRadius: 5,
  },
});

export default CustomInput;
