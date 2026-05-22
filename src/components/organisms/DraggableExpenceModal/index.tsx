import { db } from "@/src/data";
import { colors, spacing } from "@/src/styles";
import BottomSheet, { BottomSheetScrollView } from "@gorhom/bottom-sheet";
import { useEffect, useMemo, useRef } from "react";
import { Text } from "react-native";
import { TransactionItem } from "../../molecules/TransactionItem";
import { styles } from "./styles";

import DateTimePicker from "@react-native-community/datetimepicker";

const transactions = db.getTransactionsFull();

export function DraggableExpenceModal() {
  const ref = useRef<BottomSheet>(null);
  const snapPoints = useMemo(() => ["37%", "80%"], []);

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
        <Text style={styles.textSubtitle}>Atividades Recentes</Text>
        <DateTimePicker
          value={new Date()}
          mode="date"
          onChange={(event, date) => console.log(date)}
        />
        {transactions.map((transaction) => (
          <TransactionItem key={transaction.id} transaction={transaction} />
        ))}
      </BottomSheetScrollView>
    </BottomSheet>
  );
}
