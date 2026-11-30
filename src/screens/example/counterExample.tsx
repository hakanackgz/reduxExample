import React from 'react';
import {
  SafeAreaView,
  Text,
  StyleSheet,
  TouchableOpacity,
  View,
} from 'react-native';
import { RouteType } from '../routes/RouteType';
import { useDispatch, useSelector } from 'react-redux';
import { decrement, increment } from '../../store/actions/counterActions';

type Props = RouteType<'CounterExample'>;

const CounterExample: React.FC<Props> = ({ navigation, route }) => {
  // const [counter,setCounter]=useState(0)
  const { counter, text } = useSelector(state => state.app);
  const dispatch =useDispatch()
  return (
    <SafeAreaView style={styles.container}>
      <View style={{ flex: 2, justifyContent: 'center', alignItems: 'center' }}>
        <Text style={{ fontSize: 50 }}> {counter} </Text>
        <Text style={{ fontSize: 50 }}> {text} </Text>
      </View>
      <View style={{ flex: 1 }}>
        <TouchableOpacity
        onPress={()=>dispatch(increment())}
        //   onPress={() => setCounter(counter + 1)}
          style={[styles.button, { backgroundColor: 'green' }]}
        >
          <Text style={styles.buttonText}>Artır</Text>
        </TouchableOpacity>
        <TouchableOpacity
        onPress={()=>dispatch(decrement())}
        //   onPress={() => setCounter(counter - 1)}
          style={[styles.button, { backgroundColor: 'red' }]}
        >
          <Text style={styles.buttonText}>Azalt</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  button: {
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    margin: 10,
    borderRadius: 10,
  },
  buttonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default CounterExample;
