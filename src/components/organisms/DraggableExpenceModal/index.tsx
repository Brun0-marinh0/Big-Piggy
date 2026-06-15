import { db } from "@/src/data";
import { colors, spacing } from "@/src/styles";
import BottomSheet, { BottomSheetScrollView } from "@gorhom/bottom-sheet";
import { useEffect, useMemo, useRef, useState } from "react";
import { Text, View } from "react-native";
import { TransactionItem } from "../../molecules/TransactionItem";
import { MonthYearPicker } from "../MonthYearPicker";
import { styles } from "./styles";

const transactions = db.getTransactionsFull();

export function DraggableExpenceModal() {
  const ref = useRef<BottomSheet>(null);
  const snapPoints = useMemo(() => ["32%", "80%"], []);

  const [selectedMonth, setSelectedMonth] = useState(new Date().getMonth() + 1);
  const [selectedYear, setSelectedYear] = useState(new Date().getFullYear());

  const filteredTransactions = useMemo(
    () =>
      transactions.filter((t) => {
        const date = new Date(t.date);
        return (
          date.getMonth() + 1 === selectedMonth &&
          date.getFullYear() === selectedYear
        );
      }),
    [selectedMonth, selectedYear],
  );

  useEffect(() => {
    const timer = setTimeout(() => ref.current?.snapToIndex(0), 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <BottomSheet
      ref={ref}
      index={0}
      snapPoints={snapPoints}
      animateOnMount
      enableDynamicSizing={false}
      enableOverDrag={false}
      backgroundStyle={{ backgroundColor: "#111" }}
      handleIndicatorStyle={{ backgroundColor: colors.text_caption }}
    >
      <BottomSheetScrollView style={{ padding: spacing.lg, gap: spacing.sm }}>
        <View style={styles.contentHeader}>
          <Text style={styles.textSubtitle}>Atividades Recentes</Text>
          <MonthYearPicker
            value={new Date()}
            onChange={(month, year) => {
              setSelectedMonth(month);
              setSelectedYear(year);
            }}
          />
        </View>

        {filteredTransactions.map((transaction) => (
          <TransactionItem key={transaction.id} transaction={transaction} />
        ))}
      </BottomSheetScrollView>
    </BottomSheet>
  );
}
