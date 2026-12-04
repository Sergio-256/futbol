import { StyleSheet, ScrollView } from 'react-native';
import dadesequip from './assets/dades/dades.json';
import InfoEquip from './components/InfoEquip';

export default function App() {
  return (
    <ScrollView style={styles.container}>
      {dadesequip.equips.map((item) => (
        <InfoEquip key={item.idTeam} equip={item} />
      ))}
    </ScrollView>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    margin:5,
    padding: 5,
    backgroundColor: "#fff",
  },
  titol: {
    margin: 5,
    fontSize: 25,
    fontWeight: "bold",

  }
});
