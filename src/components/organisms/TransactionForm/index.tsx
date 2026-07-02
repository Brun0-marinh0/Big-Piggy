import type { TransactionType } from "@/src/data";
import { LinearGradient } from "expo-linear-gradient";
import { useRef, useState } from "react";
import { Text, TextInput, TouchableOpacity, View } from "react-native";
import { styles } from "./styles";

export function TransactionForm() {
  const gradientPrimaryColors = useState("#FF4B4E");
  const Transaction = useState("expense");
  const isPaid = useState(true);

  const setCheckTypeTransaction = (type: TransactionType, color: string) => {
    Transaction[1](type);
    gradientPrimaryColors[1](color);
  };

  const inputValue = useRef<TextInput>(null);

  return (
    <View>
      <LinearGradient
        colors={["#181818", "#181818", gradientPrimaryColors[0]]}
        locations={[0, 0.5, 1.0]}
        start={{ x: 0, y: 1 }}
        end={{ x: 1, y: 0 }}
        style={styles.card}
      >
        <View style={styles.coontentSpacing}>
          <View style={styles.contentTypeTransaction}>
            <TouchableOpacity
              style={styles.transactionType}
              onPress={() => setCheckTypeTransaction("expense", "#FF4B4E")}
            >
              <Text style={styles.transactionTypeButton}>Despesa</Text>
              {Transaction[0] === "expense" ? (
                <View style={styles.line}></View>
              ) : null}
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.transactionType}
              onPress={() => setCheckTypeTransaction("transfer", "#22C26C")}
            >
              <Text style={styles.transactionTypeButton}>Transferência</Text>
              {Transaction[0] === "transfer" ? (
                <View style={styles.line}></View>
              ) : null}
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.transactionType}
              onPress={() => setCheckTypeTransaction("income", "#574BFF")}
            >
              <Text style={styles.transactionTypeButton}>Receita</Text>
              {Transaction[0] === "income" ? (
                <View style={styles.line}></View>
              ) : null}
            </TouchableOpacity>
          </View>
          <View style={styles.inputValueContainer}>
            <Text style={styles.inputValueText}>R$:</Text>
            <TextInput
              ref={inputValue}
              style={styles.inputValueText}
              placeholderTextColor="#ffffff60"
              placeholder="00,00"
              keyboardType="numeric"
            />
          </View>
        </View>
        <View style={styles.contentPaymentStatus}>
          <TouchableOpacity
            style={styles.paymentStatusButton}
            onPress={() => {
              isPaid[1](true);
            }}
          >
            <Text style={styles.textpaymentStatusButton}>Pago</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.paymentStatusButton}
            onPress={() => {
              isPaid[1](false);
            }}
          >
            <Text style={styles.textpaymentStatusButton}>Não Pago</Text>
          </TouchableOpacity>
        </View>
      </LinearGradient>
    </View>
  );
}
