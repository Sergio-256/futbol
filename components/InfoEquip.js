import { StyleSheet, Text, View, Image } from 'react-native';

const InfoEquip = ({ equip }) => {
  return (
    <View style={styles.targeta}>
      <Image source={{ uri: equip.strBadge }} style={styles.escut} />
      <Text style={styles.titol}>{equip.strTeam}</Text>
      <Text>Fundat el {equip.intFormedYear}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  titol: {
    margin: 5,
    fontSize: 25,
    fontWeight: "bold",
  },
  escut: {
    width: 100,
    height: 100,
    resizeMode: "contain",
  },
  targeta: {
    width: "90%",
    maxWidth: 360,
    padding: 20,
    backgroundColor: "#ffffff",
    borderRadius: 16,
    overflow: "hidden",
    elevation: 5,
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    justifyContent: "center",
    alignItems: "center",
    margin: 10,
  },
});

export default InfoEquip;