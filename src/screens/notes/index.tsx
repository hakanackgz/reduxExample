import React from 'react'
import { SafeAreaView, Text, StyleSheet, FlatList, View } from 'react-native'
import { RouteType } from '../routes/RouteType'
import { useSelector } from 'react-redux'
import NoteItem from '../../components/notes/noteItem'
import { NoteAdd } from 'iconsax-react-nativejs'
import APPCOLORS from '../../theme/colors'

type Props = RouteType<'index'>

const Notes: React.FC<Props> = ({ navigation, route }) => {
    const {notes}=useSelector(state=>state.notes)
    return (
        <SafeAreaView style={styles.container}>
        <FlatList
        ListEmptyComponent={<View style={{
            justifyContent:"center",
            alignItems:"center",
            height:500
        }}>
            <NoteAdd size={100} variant='Bold' color={APPCOLORS.PRIMARY}/>
            <Text style={{color:"gray",fontSize:18,marginTop:30}}>Henüz not yok hemen bir not ekle</Text>
        </View>}
        data={notes} renderItem={({item})=><NoteItem note={item}/>}/>
        </SafeAreaView>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
})

export default Notes
