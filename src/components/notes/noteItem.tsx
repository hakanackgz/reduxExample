import React from 'react';
import { SafeAreaView, Text, StyleSheet, Pressable, View } from 'react-native';
import { RouteType } from '../routes/RouteType';
import { Edit2, Trash } from 'iconsax-react-nativejs';
import { useDispatch } from 'react-redux';
import { deleteNote } from '../../store/actions/notesActions';
import { useNavigation } from '@react-navigation/native';
import { NOTESROUTES } from '../../utils/routes';

type Props = RouteType<'noteItem'>;

const NoteItem: React.FC<Props> = ({ note }) => {
  const dispatch = useDispatch();
  const navigation =useNavigation()
  return (
    <Pressable style={styles.container}>
      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'flex-end',
          alignItems: 'center',
        }}
      >
        <Pressable
        onPress={()=>navigation.navigate(NOTESROUTES.UPDATENOTE,{note})}
         style={{ marginHorizontal: 5 }}>
          <Edit2 size={30} color="blue" variant="Bold" />
        </Pressable>
        <Pressable
          onPress={() => dispatch(deleteNote(note.id))}
          style={{ marginHorizontal: 5 }}
        >
          <Trash size={30} color="red" variant="Bold" />
        </Pressable>
      </View>
      <Text style={{ fontSize: 20, fontWeight: '800', marginVertical: 10 }}>
        {note.title}
      </Text>
      <Text style={{ fontSize: 14 }}>{note.description}</Text>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#dfdfdfff',
    padding: 10,
    margin: 10,
    paddingVertical: 20,
    borderRadius: 10,
  },
});

export default NoteItem;
