import { StyleSheet, Text, View } from "react-native";

export default function Transactions() {
  return (
    <View style={styles.container}>
      <Text>
        Em breve, aqui você poderá gerenciar suas transações financeiras.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 40,
    paddingHorizontal: 24,
  },
});
