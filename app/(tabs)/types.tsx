import React from 'react';
import { StyleSheet, ScrollView, View, Text } from 'react-native';

// Данные о типах пенопласта для красок
const typesData = [
  {
    id: 1,
    name: 'Стандартты полистирол',
    description: 'Ең көп таралған және бояу жасауға ең қолайлы түрі',
    icon: '🎨',
    characteristics: [
      'Ксилолда оңай ериді',
      'Ашық түсті бояу береді',
      'Жақсы желімділік қасиеттері',
      'Тез құрамындағы',
      'Тұрақты консистенция'
    ],
    usage: 'Көше тіректері, көпірлер, сыртқы қабырғалар',
    advantages: ['Ең арзан', 'Колжетімді', 'Жоғары сапалы бояу'],
    disadvantages: ['Ультракүлгін сәулеге төзімсіз', 'Температураға сезімтал']
  },
  {
    id: 2,
    name: 'Жоғары тығыздықты пенопласт',
    description: 'Тығыз құрылымды, берік бояу үшін',
    icon: '🏗️',
    characteristics: [
      'Тығыз құрылым',
      'Жоғары беріктік',
      'Баяу ериді',
      'Тұтас қабат жасайды',
      'Төзімділігі жоғары'
    ],
    usage: 'Жол белгілері, өнеркәсіптік объектілер',
    advantages: ['Төзімді', 'Ауа-райына төзімді', 'Ұзақ мерзімді'],
    disadvantages: ['Көп еріткіш қажет', 'Бағасы жоғары']
  },
  {
    id: 3,
    name: 'Экструзиялық пенопласт',
    description: 'Біртекті құрылымды, сапалы бояу үшін',
    icon: '🔬',
    characteristics: [
      'Біртекті құрылым',
      'Түссіз еру',
      'Жеңіл дисперсиялану',
      'Тұрақты түс',
      'Жақсы қабылдау'
    ],
    usage: 'Сәндік бояулар, архитектуралық элементтер',
    advantages: ['Біртекті түс', 'Жақсы қабылдау', 'Тұрақтылық'],
    disadvantages: ['Сирек кездеседі', 'Қымбат']
  },
  {
    id: 4,
    name: 'Қайта өңделген пенопласт',
    description: 'Экологиялық таза, қалдықтарды пайдалану',
    icon: '♻️',
    characteristics: [
      'Қалдық материалдар',
      'Экологиялық таза',
      'Әртүрлі құрам',
      'Аралас түсті',
      'Төменгі сапа'
    ],
    usage: 'Уақытша конструкциялар, шаруашылық құрылыстар',
    advantages: ['Экологиялық', 'Ең арзан', 'Қалдықтарды азайтады'],
    disadvantages: ['Тұрақсыз сапа', 'Болмашы түс']
  },
  {
    id: 5,
    name: 'Арнайы қоспалармен пенопласт',
    description: 'Жақсартылған қасиеттері бар түрлер',
    icon: '⚡',
    characteristics: [
      'Өртке төзімді қоспалар',
      'Ультракүлгінге төзімді',
      'Арнайы пигменттер',
      'Жақсартылған төзімділік',
      'Ерекше қасиеттер'
    ],
    usage: 'Арнайы объектілер, мәдени мұралар',
    advantages: ['Жақсартылған төзімділік', 'Арнайы қасиеттер', 'Ұзақ мерзімді'],
    disadvantages: ['Өте қымбат', 'Сирек кездеседі']
  }
];

const comparisonData = [
  { property: 'Бояу сапасы', best: 'Экструзиялық', worst: 'Қайта өңделген' },
  { property: 'Құны', best: 'Қайта өңделген', worst: 'Арнайы қоспалармен' },
  { property: 'Колжетімділік', best: 'Стандартты', worst: 'Арнайы қоспалармен' },
  { property: 'Төзімділік', best: 'Жоғары тығыздықты', worst: 'Қайта өңделген' },
  { property: 'Экологиялықтығы', best: 'Қайта өңделген', worst: 'Стандартты' }
];

const solventData = [
  {
    type: 'Стандартты',
    solvents: ['Ксилол', 'Ацетон', 'Скипидар'],
    ratio: '1:2 (пенопласт:еріткіш)',
    time: '2-3 сағат'
  },
  {
    type: 'Жоғары тығыздықты',
    solvents: ['Ксилол', 'Толуол'],
    ratio: '1:3 (пенопласт:еріткіш)',
    time: '4-6 сағат'
  },
  {
    type: 'Экструзиялық',
    solvents: ['Ацетон', 'Ксилол'],
    ratio: '1:1.5 (пенопласт:еріткіш)',
    time: '1-2 сағат'
  },
  {
    type: 'Қайта өңделген',
    solvents: ['Ксилол', 'Ацетон'],
    ratio: '1:2 (пенопласт:еріткіш)',
    time: '3-4 сағат'
  }
];

export default function TypesScreen() {
  return (
    <ScrollView style={styles.container}>
      {/* Заголовок раздела */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Бояуға арналған пенопласт түрлері</Text>
        <Text style={styles.headerSubtitle}>
          Әр түрдің бояу жасауға жарамдылығы мен ерекшеліктері
        </Text>
      </View>

      {/* Введение */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Бояу үшін пенопласт таңдау</Text>
        <View style={styles.introCard}>
          <Text style={styles.introText}>
            Пенопласттың әртүрлі түрлері бояу жасауға әртүрлі жарамдылыққа ие.
            Дұрыс түрді таңдау - бұл сапалы және төзімді бояу алудың негізгі шарты.
          </Text>
        </View>
      </View>

      {/* Виды пенопласта для красок */}
      {typesData.map((type) => (
        <View key={type.id} style={styles.section}>
          <View style={styles.typeCard}>
            {/* Заголовок типа */}
            <View style={styles.typeHeader}>
              <Text style={styles.typeIcon}>{type.icon}</Text>
              <View style={styles.typeTitleContainer}>
                <Text style={styles.typeName}>{type.name}</Text>
                <Text style={styles.typeDescription}>{type.description}</Text>
              </View>
            </View>

            {/* Характеристики для краски */}
            <View style={styles.characteristicsSection}>
              <Text style={styles.subsectionTitle}>Бояуға арналған сипаттамалары</Text>
              <View style={styles.characteristicsList}>
                {type.characteristics.map((char, index) => (
                  <View key={index} style={styles.characteristicItem}>
                    <Text style={styles.bullet}>•</Text>
                    <Text style={styles.characteristicText}>{char}</Text>
                  </View>
                ))}
              </View>
            </View>

            {/* Применение в покраске */}
            <View style={styles.usageSection}>
              <Text style={styles.subsectionTitle}>Бояуда қолданылуы</Text>
              <Text style={styles.usageText}>{type.usage}</Text>
            </View>

            {/* Плюсы и минусы для краски */}
            <View style={styles.prosConsSection}>
              <View style={styles.prosColumn}>
                <Text style={styles.prosTitle}>Бояуға артықшылықтары</Text>
                {type.advantages.map((adv, index) => (
                  <View key={index} style={styles.advantageItem}>
                    <Text style={styles.advantageIcon}>✅</Text>
                    <Text style={styles.advantageText}>{adv}</Text>
                  </View>
                ))}
              </View>
              <View style={styles.consColumn}>
                <Text style={styles.consTitle}>Бояуда кемшіліктері</Text>
                {type.disadvantages.map((dis, index) => (
                  <View key={index} style={styles.disadvantageItem}>
                    <Text style={styles.disadvantageIcon}>❌</Text>
                    <Text style={styles.disadvantageText}>{dis}</Text>
                  </View>
                ))}
              </View>
            </View>
          </View>
        </View>
      ))}

      {/* Таблица растворителей */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Еріткіштер мен пропорциялар</Text>
        <View style={styles.solventCard}>
          <Text style={styles.solventTitle}>Әр түр үшін еріткіштер</Text>
          {solventData.map((item, index) => (
            <View key={index} style={styles.solventItem}>
              <View style={styles.solventHeader}>
                <Text style={styles.solventType}>{item.type}</Text>
                <Text style={styles.solventRatio}>{item.ratio}</Text>
              </View>
              <View style={styles.solventContent}>
                <Text style={styles.solventLabel}>Еріткіштер:</Text>
                <Text style={styles.solventValue}>{item.solvents.join(', ')}</Text>
              </View>
              <View style={styles.solventContent}>
                <Text style={styles.solventLabel}>Еру уақыты:</Text>
                <Text style={styles.solventValue}>{item.time}</Text>
              </View>
            </View>
          ))}
        </View>
      </View>

      {/* Сравнительная таблица */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Салыстырмалы кесте</Text>
        <View style={styles.comparisonCard}>
          <Text style={styles.comparisonTitle}>Бояу қасиеттері бойынша салыстыру</Text>
          <View style={styles.comparisonHeader}>
            <Text style={styles.comparisonProperty}>Көрсеткіш</Text>
            <Text style={styles.comparisonBest}>Ең жақсы</Text>
            <Text style={styles.comparisonWorst}>Ең нашар</Text>
          </View>
          {comparisonData.map((item, index) => (
            <View key={index} style={styles.comparisonRow}>
              <Text style={styles.comparisonProperty}>{item.property}</Text>
              <Text style={styles.comparisonBest}>{item.best}</Text>
              <Text style={styles.comparisonWorst}>{item.worst}</Text>
            </View>
          ))}
        </View>
      </View>

      {/* Рекомендации по выбору */}
      <View style={styles.section}>
        <View style={styles.recommendationCard}>
          <Text style={styles.recommendationTitle}>Таңдауға ұсыныстар</Text>
          <View style={styles.recommendationList}>
            <View style={styles.recommendationItem}>
              <Text style={styles.recommendationIcon}>🎯</Text>
              <Text style={styles.recommendationText}>
                <Text style={styles.highlight}>Көше тіректері үшін:</Text> Стандартты полистирол - ең үнемді және тиімді шешім
              </Text>
            </View>
            <View style={styles.recommendationItem}>
              <Text style={styles.recommendationIcon}>🏗️</Text>
              <Text style={styles.recommendationText}>
                <Text style={styles.highlight}>Көпірлер үшін:</Text> Жоғары тығыздықты пенопласт - жоғары төзімділік
              </Text>
            </View>
            <View style={styles.recommendationItem}>
              <Text style={styles.recommendationIcon}>🌱</Text>
              <Text style={styles.recommendationText}>
                <Text style={styles.highlight}>Экологиялық нұсқа:</Text> Қайта өңделген пенопласт - қалдықтарды азайту
              </Text>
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
    backgroundColor: '#1976D2',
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
  introCard: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  introText: {
    fontSize: 14,
    color: '#4b5563',
    lineHeight: 20,
    textAlign: 'center',
  },
  typeCard: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    marginBottom: 16,
  },
  typeHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  typeIcon: {
    fontSize: 32,
    marginRight: 12,
    marginTop: 2,
  },
  typeTitleContainer: {
    flex: 1,
  },
  typeName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#212121',
    marginBottom: 4,
  },
  typeDescription: {
    fontSize: 14,
    color: '#666',
    lineHeight: 18,
  },
  characteristicsSection: {
    marginBottom: 16,
  },
  subsectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#212121',
    marginBottom: 8,
  },
  characteristicsList: {
    backgroundColor: '#f8f9fa',
    padding: 12,
    borderRadius: 8,
  },
  characteristicItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 4,
  },
  bullet: {
    fontSize: 14,
    color: '#1976D2',
    marginRight: 8,
    marginTop: 2,
  },
  characteristicText: {
    fontSize: 13,
    color: '#4b5563',
    lineHeight: 18,
    flex: 1,
  },
  usageSection: {
    marginBottom: 16,
  },
  usageText: {
    fontSize: 14,
    color: '#4b5563',
    fontStyle: 'italic',
    backgroundColor: '#f0f9ff',
    padding: 12,
    borderRadius: 8,
    borderLeftWidth: 3,
    borderLeftColor: '#1976D2',
  },
  prosConsSection: {
    flexDirection: 'row',
    gap: 12,
  },
  prosColumn: {
    flex: 1,
    backgroundColor: '#f0f9f0',
    padding: 12,
    borderRadius: 8,
  },
  consColumn: {
    flex: 1,
    backgroundColor: '#fef2f2',
    padding: 12,
    borderRadius: 8,
  },
  prosTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#2E7D32',
    marginBottom: 8,
    textAlign: 'center',
  },
  consTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#d32f2f',
    marginBottom: 8,
    textAlign: 'center',
  },
  advantageItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  disadvantageItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  advantageIcon: {
    fontSize: 12,
    marginRight: 6,
  },
  disadvantageIcon: {
    fontSize: 12,
    marginRight: 6,
  },
  advantageText: {
    fontSize: 12,
    color: '#2E7D32',
    flex: 1,
    lineHeight: 14,
  },
  disadvantageText: {
    fontSize: 12,
    color: '#d32f2f',
    flex: 1,
    lineHeight: 14,
  },
  solventCard: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  solventTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#212121',
    marginBottom: 16,
    textAlign: 'center',
  },
  solventItem: {
    backgroundColor: '#f8f9fa',
    padding: 16,
    borderRadius: 8,
    marginBottom: 12,
  },
  solventHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  solventType: {
    fontSize: 14,
    fontWeight: '600',
    color: '#212121',
  },
  solventRatio: {
    fontSize: 12,
    color: '#1976D2',
    fontWeight: '500',
  },
  solventContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  solventLabel: {
    fontSize: 12,
    color: '#666',
  },
  solventValue: {
    fontSize: 12,
    color: '#212121',
    fontWeight: '500',
  },
  comparisonCard: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  comparisonTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#212121',
    marginBottom: 16,
    textAlign: 'center',
  },
  comparisonHeader: {
    flexDirection: 'row',
    borderBottomWidth: 2,
    borderBottomColor: '#1976D2',
    paddingBottom: 8,
    marginBottom: 8,
  },
  comparisonRow: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: '#e5e5e5',
    paddingVertical: 8,
  },
  comparisonProperty: {
    flex: 2,
    fontSize: 12,
    fontWeight: '600',
    color: '#212121',
  },
  comparisonBest: {
    flex: 1,
    fontSize: 12,
    color: '#2E7D32',
    fontWeight: '500',
    textAlign: 'center',
  },
  comparisonWorst: {
    flex: 1,
    fontSize: 12,
    color: '#d32f2f',
    fontWeight: '500',
    textAlign: 'center',
  },
  recommendationCard: {
    backgroundColor: '#E3F2FD',
    padding: 20,
    borderRadius: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#1976D2',
  },
  recommendationTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1976D2',
    marginBottom: 12,
    textAlign: 'center',
  },
  recommendationList: {
    gap: 12,
  },
  recommendationItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  recommendationIcon: {
    fontSize: 20,
    marginRight: 12,
    marginTop: 2,
  },
  recommendationText: {
    flex: 1,
    fontSize: 14,
    color: '#1565C0',
    lineHeight: 20,
  },
  highlight: {
    fontWeight: '600',
    color: '#1976D2',
  },
  bottomSpacer: {
    height: 20,
  },
});