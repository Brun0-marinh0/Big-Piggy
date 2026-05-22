import dayjs from "dayjs";
import "dayjs/locale/pt-br";
import { Text, View } from "react-native";
import { CategoryIcons } from "../../atoms/CategoryIcons";
import { styles } from "./styles";

import isToday from "dayjs/plugin/isToday";
dayjs.extend(isToday);

dayjs.locale("pt-br");

function formatDate(date: string) {
  const d = dayjs(date);
  const isToday = d.isToday();

  return isToday ? `Hoje, ${d.format("HH:mm")}` : d.format("DD/MM/YYYY, HH:mm");
}

export function TransactionItem({ transaction }: { transaction: any }) {
  return (
    <View style={styles.container}>
      <View style={styles.contentCategory}>
        <CategoryIcons
          icon={transaction.category?.icon}
          color={transaction.category?.color}
        />
        <View>
          <Text style={styles.textCategory}>{transaction.description}</Text>
          <Text style={styles.textCaption}>
            {transaction.account?.name} {formatDate(transaction.date)}
          </Text>
        </View>
      </View>
      <View>
        <Text
          style={[
            styles.textAmount,
            transaction.amount < 0 ? styles.textExpense : styles.textAmount,
          ]}
        >
          {`${transaction.amount < 0 ? "-" : ""} R$ ${Math.abs(transaction.amount).toFixed(2)}`}
        </Text>
        <Text style={styles.typePill}>{transaction.type}</Text>
      </View>
    </View>
  );
}
