import { colors, palette } from "@/src/styles/colors";
import { typography } from "@/src/styles/typography";
import { CalendarBlankIcon, CaretDownIcon } from "phosphor-react-native";
import { useRef, useState } from "react";
import { Modal, ScrollView, Text, TouchableOpacity, View } from "react-native";
import { ITEM_HEIGHT, styles } from "./styles";

const MONTHS = [
  "Janeiro",
  "Fevereiro",
  "Março",
  "Abril",
  "Maio",
  "Junho",
  "Julho",
  "Agosto",
  "Setembro",
  "Outubro",
  "Novembro",
  "Dezembro",
];

const CURRENT_YEAR = new Date().getFullYear();
const YEARS = Array.from({ length: 21 }, (_, i) =>
  String(CURRENT_YEAR - 10 + i),
);

interface MonthYearPickerProps {
  value?: Date;
  onChange?: (month: number, year: number) => void;
}

export function MonthYearPicker({ value, onChange }: MonthYearPickerProps) {
  const initialDate = value ?? new Date();
  const [open, setOpen] = useState(false);
  const [selectedMonth, setSelectedMonth] = useState(
    MONTHS[initialDate.getMonth()],
  );
  const [selectedYear, setSelectedYear] = useState(
    String(initialDate.getFullYear()),
  );

  const monthScrollRef = useRef<ScrollView>(null);
  const yearScrollRef = useRef<ScrollView>(null);

  const displayDate = `${selectedMonth} ${selectedYear}`;

  function handleOpen() {
    const date = value ?? new Date();
    setSelectedMonth(MONTHS[date.getMonth()]);
    setSelectedYear(String(date.getFullYear()));
    setOpen(true);
  }

  function handleConfirm() {
    const monthIndex = MONTHS.indexOf(selectedMonth) + 1;
    const year = parseInt(selectedYear, 10);
    onChange?.(monthIndex, year);
    setOpen(false);
  }

  function handleMonthScroll(e: any) {
    const index = Math.round(e.nativeEvent.contentOffset.y / ITEM_HEIGHT);
    if (MONTHS[index]) setSelectedMonth(MONTHS[index]);
  }

  function handleYearScroll(e: any) {
    const index = Math.round(e.nativeEvent.contentOffset.y / ITEM_HEIGHT);
    if (YEARS[index]) setSelectedYear(YEARS[index]);
  }

  return (
    <View>
      <TouchableOpacity style={styles.buttonSelectDate} onPress={handleOpen}>
        <CalendarBlankIcon
          size={typography.size["2xl"]}
          color={colors.primary}
        />
        <Text style={styles.textButtonSelectDate}>{displayDate}</Text>
        <CaretDownIcon
          size={typography.size["2xl"]}
          color={palette.gray[400]}
        />
      </TouchableOpacity>

      <Modal
        visible={open}
        transparent
        animationType="fade"
        onRequestClose={() => setOpen(false)}
      >
        <View style={styles.overlay}>
          <View style={styles.pickerContainer}>
            <View style={styles.pickerHeader}>
              <TouchableOpacity onPress={() => setOpen(false)}>
                <Text style={styles.cancelText}>Cancelar</Text>
              </TouchableOpacity>
              <Text style={styles.pickerTitle}>Selecionar data</Text>
              <TouchableOpacity onPress={handleConfirm}>
                <Text style={styles.confirmText}>Confirmar</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.pickerRow}>
              {/* Meses */}
              <View style={styles.pickerColumn}>
                <View style={styles.selectionIndicator} />
                <ScrollView
                  ref={monthScrollRef}
                  showsVerticalScrollIndicator={false}
                  snapToInterval={ITEM_HEIGHT}
                  decelerationRate="fast"
                  contentOffset={{
                    x: 0,
                    y: MONTHS.indexOf(selectedMonth) * ITEM_HEIGHT,
                  }}
                  onMomentumScrollEnd={handleMonthScroll}
                  contentContainerStyle={styles.scrollContentContainer}
                >
                  {MONTHS.map((month) => (
                    <View key={month} style={styles.itemRow}>
                      <Text
                        style={
                          selectedMonth === month
                            ? styles.itemTextActive
                            : styles.itemTextInactive
                        }
                      >
                        {month}
                      </Text>
                    </View>
                  ))}
                </ScrollView>
              </View>

              {/* Anos */}
              <View style={styles.yearColumn}>
                <View style={styles.selectionIndicator} />
                <ScrollView
                  ref={yearScrollRef}
                  showsVerticalScrollIndicator={false}
                  snapToInterval={ITEM_HEIGHT}
                  decelerationRate="fast"
                  contentOffset={{
                    x: 0,
                    y: YEARS.indexOf(selectedYear) * ITEM_HEIGHT,
                  }}
                  onMomentumScrollEnd={handleYearScroll}
                  contentContainerStyle={styles.scrollContentContainer}
                >
                  {YEARS.map((year) => (
                    <View key={year} style={styles.itemRow}>
                      <Text
                        style={
                          selectedYear === year
                            ? styles.itemTextActive
                            : styles.itemTextInactive
                        }
                      >
                        {year}
                      </Text>
                    </View>
                  ))}
                </ScrollView>
              </View>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}
