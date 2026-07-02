import { TransactionForm } from "@/src/components/organisms/TransactionForm";
import type { TransactionType } from "@/src/data";
import { useState } from "react";
import { StyleSheet, Text, View } from "react-native";

export default function Transactions() {
  const transaction = useState({
    id: "",
    accountId: "",
    categoryId: "",
    amount: 0,
    type: "" as TransactionType | "",
    description: "",
    date: "",
  });

  return (
    <>
      <TransactionForm />
      <View style={styles.container}>
        <Text>Transactions</Text>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 40,
    paddingHorizontal: 24,
  },
});
