import React from 'react';
import { StyleSheet, ScrollView, View, Text } from 'react-native';

// Данные о применении пенопласта для красок
const paintData = [
  {
    year: "1960",
    event: "Пенопласттың ерігіштігі ашылды",
    description: "Ксилол және ацетон сияқты еріткіштерде оңай еритіні анықталды"
  },
  {
    year: "1970",
    event: "Бірінші тәжірибелік бояулар",
    description: "Қалдық пенопластты пайдаланып бояу жасау әдістері пайда болды"
  },
  {
    year: "1985",
    event: "Өнерөсімпаздар арасында танымалдық",
    description: "Суретшілер арзан және төзімді бояу ретінде қолдана бастады"
  },
  {
    year: "2000",
    event: "Экологиялық бағыттағы зерттеулер",
    description: "Қалдықтарды пайдалы мақсатта қолдану технологиялары дами бастады"
  },
  {
    year: "2015",
    event: "Көше конструкцияларына қолдану",
    description: "Тіректер мен көпірлерді бояуда тиімділігі дәлелденді"
  },
  {
    year: "2023",
    event: "Қазақстандағы зерттеулер",
    description: "Жергілікті жағдайларға бейімделген рецептуралар әзірленді"
  }
];

const advantagesData = [
  {
    property: "Төзімділік",
    value: "Өте жоғары",
    description: "Атмосфералық әсерлерге төзімді, 5+ жыл сақталады",
    icon: "⏳"
  },
  {
    property: "Құны",
    value: "Өте төмен",
    description: "Дәстүрлі бояуларға қарағанда 10 есе арзан",
    icon: "💰"
  },
  {
    property: "Экологиялықтығы",
    value: "Жақсы",
    description: "Қалдықтарды қайта пайдалану, улы емес",
    icon: "🌱"
  },
  {
    property: "Дайындау оңайлығы",
    value: "Қарапайым",
    description: "Үй жағдайында оңай дайындалады",
    icon: "🔧"
  },
  {
    property: "Желімділік",
    value: "Жақсы",
    description: "Бетке жақсы жабысады, төгілмейді",
    icon: "🎨"
  },
  {
    property: "Түрлі-түстілік",
    value: "Өзгергіш",
    description: "Пигменттер қосу арқылы түсін өзгертуге болады",
    icon: "🌈"
  }
];

const materialData = [
  {
    step: "1",
    name: "Пенопласт",
    description: "Негізгі компонент - қалдық пенопласт",
    amount: "100 г"
  },
  {
    step: "2",
    name: "Еріткіш",
    description: "Ксилол немесе ацетон",
    amount: "200 мл"
  },
  {
    step: "3",
    name: "Пигмент",
    description: "Түс беру үшін бояғыш зат",
    amount: "10-20 г"
  },
  {
    step: "4",
    name: "Қоспа",
    description: "Тұрақтылықты арттыратын қоспалар",
    amount: "5-10 г"
  }
];

export default function AboutScreen() {
  return (
    <ScrollView style={styles.container}>
      {/* Заголовок раздела */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Бояу ретіндегі пенопласт</Text>
        <Text style={styles.headerSubtitle}>
          Көше тіректеріне арналған ұзақ мерзімді бояу технологиясы
        </Text>
      </View>

      {/* Что такое пенопластная краска */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Пенопластты бояу деген не?</Text>
        <View style={styles.infoCard}>
          <Text style={styles.infoText}>
            Пенопластты бояу - бұл қалдық пенопластты химиялық еріткіштерде ерітіп,
            пигменттер қосып алынатын экологиялық таза және үнемді бояу.
            Ол көше тіректері, көпірлер және сыртқы конструкцияларды бояуға арналған.
          </Text>
          <View style={styles.featureRow}>
            <View style={styles.featureItem}>
              <Text style={styles.featureIcon}>🎨</Text>
              <Text style={styles.featureText}>Бояу</Text>
            </View>
            <View style={styles.featureItem}>
              <Text style={styles.featureIcon}>🌧️</Text>
              <Text style={styles.featureText}>Ауа-райына төзімді</Text>
            </View>
            <View style={styles.featureItem}>
              <Text style={styles.featureIcon}>♻️</Text>
              <Text style={styles.featureText}>Қайта өңдеу</Text>
            </View>
          </View>
        </View>
      </View>

      {/* История развития технологии */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Технологияның даму тарихы</Text>
        <View style={styles.historyCard}>
          {paintData.map((item, index) => (
            <View key={index} style={styles.historyItem}>
              <View style={styles.yearBadge}>
                <Text style={styles.yearText}>{item.year}</Text>
              </View>
              <View style={styles.historyContent}>
                <Text style={styles.eventTitle}>{item.event}</Text>
                <Text style={styles.eventDescription}>{item.description}</Text>
              </View>
            </View>
          ))}
        </View>
      </View>

      {/* Преимущества пенопластной краски */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Негізгі артықшылықтары</Text>
        <View style={styles.propertiesGrid}>
          {advantagesData.map((item, index) => (
            <View key={index} style={styles.propertyCard}>
              <Text style={styles.propertyIcon}>{item.icon}</Text>
              <Text style={styles.propertyName}>{item.property}</Text>
              <Text style={styles.propertyValue}>{item.value}</Text>
              <Text style={styles.propertyDescription}>{item.description}</Text>
            </View>
          ))}
        </View>
      </View>

      {/* Компоненты краски */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Бояу құрамы</Text>
        <View style={styles.productionCard}>
          <Text style={styles.productionTitle}>Негізгі компоненттер</Text>
          <View style={styles.productionSteps}>
            {materialData.map((item, index) => (
              <View key={index} style={styles.stepItem}>
                <Text style={styles.stepNumber}>{item.step}</Text>
                <View style={styles.stepContent}>
                  <Text style={styles.stepName}>{item.name}</Text>
                  <Text style={styles.stepDescription}>{item.description}</Text>
                  <Text style={styles.stepAmount}>{item.amount}</Text>
                </View>
              </View>
            ))}
          </View>
          <Text style={styles.productionInfo}>
            Барлық компоненттер қолжетімді және арзан. Бояу дайындау процесі
            қауіпсіз және үй жағдайында орындауға болады.
          </Text>
        </View>
      </View>

      {/* Технические характеристики краски */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Техникалық сипаттамалар</Text>
        <View style={styles.techCard}>
          <View style={styles.techRow}>
            <Text style={styles.techLabel}>Құрғау уақыты:</Text>
            <Text style={styles.techValue}>2-4 сағат</Text>
          </View>
          <View style={styles.techRow}>
            <Text style={styles.techLabel}>Қызмет мерзімі:</Text>
            <Text style={styles.techValue}>5-7 жыл</Text>
          </View>
          <View style={styles.techRow}>
            <Text style={styles.techLabel}>Жұмыс температурасы:</Text>
            <Text style={styles.techValue}>-30°C до +60°C</Text>
          </View>
          <View style={styles.techRow}>
            <Text style={styles.techLabel}>Шығыны:</Text>
            <Text style={styles.techValue}>150-200 г/м²</Text>
          </View>
          <View style={styles.techRow}>
            <Text style={styles.techLabel}>Түс саны:</Text>
            <Text style={styles.techValue}>Шексіз (пигменттер арқылы)</Text>
          </View>
        </View>
      </View>

      {/* Экономическая эффективность */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Экономикалық тиімділік</Text>
        <View style={styles.economyCard}>
          <View style={styles.economyItem}>
            <Text style={styles.economyIcon}>💰</Text>
            <View style={styles.economyContent}>
              <Text style={styles.economyTitle}>Шығындарды салыстыру</Text>
              <Text style={styles.economyText}>Дәстүрлі бояу: 5000 тг/л</Text>
              <Text style={styles.economyText}>Пенопластты бояу: 500 тг/л</Text>
              <Text style={styles.economySavings}>90% үнемдеу</Text>
            </View>
          </View>
          <View style={styles.economyItem}>
            <Text style={styles.economyIcon}>🌍</Text>
            <View style={styles.economyContent}>
              <Text style={styles.economyTitle}>Экологиялық әсер</Text>
              <Text style={styles.economyText}>Қалдықтар азаяды</Text>
              <Text style={styles.economyText}>Улы заттар жоқ</Text>
              <Text style={styles.economyText}>Табиғатқа зиянсыз</Text>
            </View>
          </View>
        </View>
      </View>

      <View style={styles.bottomSpacer} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  header: {
    backgroundColor: '#2E7D32',
    padding: 24,
    paddingTop: 60,
    paddingBottom: 20,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: 'white',
    textAlign: 'center',
    marginBottom: 8,
  },
  headerSubtitle: {
    fontSize: 16,
    color: 'white',
    textAlign: 'center',
    opacity: 0.9,
    lineHeight: 20,
  },
  section: {
    padding: 20,
    paddingTop: 0,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#212121',
    marginBottom: 16,
    textAlign: 'center',
  },
  infoCard: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  infoText: {
    fontSize: 14,
    color: '#4b5563',
    lineHeight: 20,
    marginBottom: 16,
    textAlign: 'center',
  },
  featureRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  featureItem: {
    alignItems: 'center',
  },
  featureIcon: {
    fontSize: 24,
    marginBottom: 4,
  },
  featureText: {
    fontSize: 12,
    color: '#666',
    fontWeight: '500',
  },
  historyCard: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  historyItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 16,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#f3f4f6',
  },
  yearBadge: {
    backgroundColor: '#2E7D32',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    marginRight: 12,
  },
  yearText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: 'white',
  },
  historyContent: {
    flex: 1,
  },
  eventTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#212121',
    marginBottom: 4,
  },
  eventDescription: {
    fontSize: 12,
    color: '#6b7280',
    lineHeight: 16,
  },
  propertiesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 12,
  },
  propertyCard: {
    width: '48%',
    backgroundColor: 'white',
    padding: 16,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    alignItems: 'center',
    marginBottom: 12,
  },
  propertyIcon: {
    fontSize: 24,
    marginBottom: 8,
  },
  propertyName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#212121',
    marginBottom: 4,
    textAlign: 'center',
  },
  propertyValue: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#2E7D32',
    marginBottom: 4,
  },
  propertyDescription: {
    fontSize: 10,
    color: '#6b7280',
    textAlign: 'center',
    lineHeight: 14,
  },
  productionCard: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  productionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#212121',
    marginBottom: 16,
    textAlign: 'center',
  },
  productionSteps: {
    gap: 12,
    marginBottom: 16,
  },
  stepItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: '#f8f9fa',
    padding: 12,
    borderRadius: 8,
  },
  stepNumber: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#2E7D32',
    marginRight: 12,
    backgroundColor: '#E8F5E8',
    width: 24,
    height: 24,
    borderRadius: 12,
    textAlign: 'center',
    lineHeight: 20,
  },
  stepContent: {
    flex: 1,
  },
  stepName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#212121',
    marginBottom: 2,
  },
  stepDescription: {
    fontSize: 12,
    color: '#666',
    marginBottom: 4,
  },
  stepAmount: {
    fontSize: 11,
    color: '#2E7D32',
    fontWeight: '500',
  },
  productionInfo: {
    fontSize: 12,
    color: '#6b7280',
    lineHeight: 16,
    textAlign: 'center',
    fontStyle: 'italic',
  },
  techCard: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  techRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#f3f4f6',
  },
  techLabel: {
    fontSize: 14,
    color: '#4b5563',
    fontWeight: '500',
  },
  techValue: {
    fontSize: 14,
    color: '#212121',
    fontWeight: '600',
  },
  economyCard: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  economyItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 20,
  },
  economyItemLast: {
    marginBottom: 0,
  },
  economyIcon: {
    fontSize: 32,
    marginRight: 16,
    marginTop: 4,
  },
  economyContent: {
    flex: 1,
  },
  economyTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#212121',
    marginBottom: 8,
  },
  economyText: {
    fontSize: 14,
    color: '#666',
    marginBottom: 2,
  },
  economySavings: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#2E7D32',
    marginTop: 4,
  },
  bottomSpacer: {
    height: 20,
  },
});