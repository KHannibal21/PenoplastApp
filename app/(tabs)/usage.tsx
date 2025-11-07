import React from 'react';
import { StyleSheet, ScrollView, View, Text } from 'react-native';

// Данные о применении пенопластовых красок
const usageData = [
  {
    id: 1,
    category: 'Көше тіректері мен бағандары',
    icon: '🛣️',
    description: 'Көшелердегі металл және темірбетон тіректерді бояу',
    applications: [
      {
        name: 'Электр қозғаушы тіректер',
        description: 'Электр қуатын тасымалдайтын металл тіректерді қорғау',
        benefits: ['Темір тотығудан қорғау', 'Эстетикалық көрініс', 'Ұзақ мерзімділік']
      },
      {
        name: 'Жол белгілері тіректері',
        description: 'Көрермендерге ақпарат беретін тіректерді бояу',
        benefits: ['Жақсы көріну', 'Ауа-райына төзімді', 'Түс тұрақтылығы']
      },
      {
        name: 'Бағаналы тіректер',
        description: 'Жол бойындағы сәндік және функционалды тіректер',
        benefits: ['Архитектуралық сәндік', 'Қорғаныш функциясы', 'Төмен құны']
      }
    ],
    advantages: ['Төзімді', 'Экономикалық', 'Орнату оңай'],
    image: '🏛️'
  },
  {
    id: 2,
    category: 'Көпірлер мен эстакадалар',
    icon: '🌉',
    description: 'Көпір конструкцияларын сыртқы әсерлерден қорғау',
    applications: [
      {
        name: 'Көпір аркалары',
        description: 'Негізгі көпір конструкцияларын бояу және қорғау',
        benefits: ['Тотығуға қарсы', 'Эстетикалық', 'Қызмет мерзімін ұзарту']
      },
      {
        name: 'Көпір тіректері',
        description: 'Судағы және жердегі тіректерді қорғау',
        benefits: ['Ылғалға төзімді', 'Химиялық төзімді', 'Температураға төзімді']
      },
      {
        name: 'Пешеходдық көпірлер',
        description: 'Жаяу адамдар үшін көпірлерді сәндеу',
        benefits: ['Қауіпсіздік', 'Сәндік', 'Төмен бакылау шығыны']
      }
    ],
    advantages: ['Жоғары төзімділік', 'Суға төзімді', 'Ұзақ мерзімді'],
    image: '🚶'
  },
  {
    id: 3,
    category: 'Өнеркәсіптік объектілер',
    icon: '🏭',
    description: 'Зауыттар мен фабрикалардың сыртқы конструкциялары',
    applications: [
      {
        name: 'Өнеркәсіптік құбырлар',
        description: 'Сыртқы коммуникациялық құбырларды қорғау',
        benefits: ['Химиялық төзімді', 'Температураға төзімді', 'Тотығуға қарсы']
      },
      {
        name: 'Цех қабырғалары',
        description: 'Өнеркәсіптік ғимараттардың сыртқы беттері',
        benefits: ['Экономикалық', 'Орнату оңай', 'Қауіпсіз']
      },
      {
        name: 'Резервуарлар мен цистерналар',
        description: 'Сыртқы резервуарларды қорғау және сәндеу',
        benefits: ['Атмосфераға төзімді', 'Түс тұрақтылығы', 'Ұзақ мерзімді']
      }
    ],
    advantages: ['Химиялық төзімді', 'Экономикалық', 'Қолдану оңай'],
    image: '⚙️'
  },
  {
    id: 4,
    category: 'Мәдениет және тарихи объектілер',
    icon: '🏛️',
    description: 'Тарихи ескерткіштер мен мәдениет объектілері',
    applications: [
      {
        name: 'Тарихи ескерткіштер',
        description: 'Тотығудан қорғау және бастапқы көріністі сақтау',
        benefits: ['Консервациялық', 'Эстетикалық', 'Тарихи дәлдік']
      },
      {
        name: 'Мұражайлар',
        description: 'Мәдени мұра нысандарының сыртқы бөліктері',
        benefits: ['Қорғаныштық', 'Сәндік', 'Ұзақ мерзімді']
      },
      {
        name: 'Мәдениет орталықтары',
        description: 'Қоғамдық ғимараттардың архитектуралық элементтері',
        benefits: ['Эстетикалық', 'Экономикалық', 'Экологиялық']
      }
    ],
    advantages: ['Консервациялық', 'Эстетикалық', 'Тарихи сәйкестік'],
    image: '🎭'
  },
  {
    id: 5,
    category: 'Спорттық нысандар',
    icon: '⚽',
    description: 'Стадиондар мен спорт кешендерінің конструкциялары',
    applications: [
      {
        name: 'Стадион орындықтары',
        description: 'Спорт нысандарының металл конструкциялары',
        benefits: ['Атмосфераға төзімді', 'Эстетикалық', 'Төмен құны']
      },
      {
        name: 'Спорт залдары',
        description: 'Спорттық ғимараттардың сыртқы элементтері',
        benefits: ['Төзімді', 'Қолдану оңай', 'Қауіпсіз']
      },
      {
        name: 'Спорт алаңдары',
        description: 'Сыртқы спорт алаңдарының қоршаулары',
        benefits: ['Ылғалға төзімді', 'Температураға төзімді', 'Ұзақ мерзімді']
      }
    ],
    advantages: ['Төзімді', 'Экономикалық', 'Көпшілікке арналған'],
    image: '🏟️'
  },
  {
    id: 6,
    category: 'Жаяу жүргіншілер аймағы',
    icon: '🚶‍♂️',
    description: 'Жаяу жүргіншілерге арналған құрылымдар',
    applications: [
      {
        name: 'Жаяу жүргіншілер көпірлері',
        description: 'Жолдарды кесіп өтуге арналған көпірлер',
        benefits: ['Қауіпсіздік', 'Эстетикалық', 'Төмен құны']
      },
      {
        name: 'Аянттар мен скверлер',
        description: 'Қоғамдық аландардың сәндік элементтері',
        benefits: ['Экологиялық', 'Эстетикалық', 'Қолдану оңай']
      },
      {
        name: 'Демалу аймақтары',
        description: 'Саябақтар мен демалу орталықтары',
        benefits: ['Эстетикалық', 'Экономикалық', 'Экологиялық']
      }
    ],
    advantages: ['Қауіпсіз', 'Эстетикалық', 'Коғамдық пайда'],
    image: '🌳'
  }
];

const statisticsData = [
  { sector: 'Көше тіректері', percentage: 40, description: 'Негізгі қолданыс саласы' },
  { sector: 'Көпірлер', percentage: 25, description: 'Екінші орында' },
  { sector: 'Өнеркәсіптік объектілер', percentage: 20, description: 'Үшінші орында' },
  { sector: 'Басқа объектілер', percentage: 15, description: 'Әртүрлі қолданыс' }
];

const economicData = [
  { parameter: 'Дәстүрлі бояу құны', value: '5000-8000 тг/л', savings: null },
  { parameter: 'Пенопластты бояу құны', value: '300-500 тг/л', savings: '90%' },
  { parameter: 'Қызмет мерзімі', value: '5-7 жыл', savings: '+200%' },
  { parameter: 'Орнату шығыны', value: '50% төмен', savings: '50%' }
];

export default function UsageScreen() {
  const renderPercentageBar = (percentage: number) => {
    return (
      <View style={styles.percentageBarContainer}>
        <View style={[styles.percentageBar, { width: `${percentage}%` }]} />
        <Text style={styles.percentageText}>{percentage}%</Text>
      </View>
    );
  };

  return (
    <ScrollView style={styles.container}>
      {/* Заголовок раздела */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Бояу қолданылуы</Text>
        <Text style={styles.headerSubtitle}>
          Пенопластты бояудың көше конструкцияларындағы қолданыс ерекшеліктері
        </Text>
      </View>

      {/* Введение */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Негізгі қолданыс салалары</Text>
        <View style={styles.introCard}>
          <Text style={styles.introText}>
            Пенопластты бояу көше тіректері, көпірлер және сыртқы конструкцияларды
            бояуға және қорғауға арналған. Оның экономикалық тиімділігі мен экологиялық тазалығы
            оны дәстүрлі бояуларға қарағанда артықшылықты етеді.
          </Text>
        </View>
      </View>

      {/* Статистика использования */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Қолданыс статистикасы</Text>
        <View style={styles.statsCard}>
          <Text style={styles.statsTitle}>Объектілер бойынша бөлісу</Text>
          {statisticsData.map((stat, index) => (
            <View key={index} style={styles.statItem}>
              <View style={styles.statInfo}>
                <Text style={styles.statSector}>{stat.sector}</Text>
                <Text style={styles.statDescription}>{stat.description}</Text>
              </View>
              {renderPercentageBar(stat.percentage)}
            </View>
          ))}
        </View>
      </View>

      {/* Экономическая эффективность */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Экономикалық тиімділік</Text>
        <View style={styles.economyCard}>
          <Text style={styles.economyTitle}>Шығындарды салыстыру</Text>
          {economicData.map((item, index) => (
            <View key={index} style={styles.economyItem}>
              <View style={styles.economyInfo}>
                <Text style={styles.economyParameter}>{item.parameter}</Text>
                <Text style={styles.economyValue}>{item.value}</Text>
              </View>
              {item.savings && (
                <View style={styles.savingsBadge}>
                  <Text style={styles.savingsText}>{item.savings}</Text>
                </View>
              )}
            </View>
          ))}
        </View>
      </View>

      {/* Основные сферы применения */}
      {usageData.map((category) => (
        <View key={category.id} style={styles.section}>
          <View style={styles.categoryCard}>
            {/* Заголовок категории */}
            <View style={styles.categoryHeader}>
              <Text style={styles.categoryIcon}>{category.icon}</Text>
              <View style={styles.categoryTitleContainer}>
                <Text style={styles.categoryName}>{category.category}</Text>
                <Text style={styles.categoryDescription}>{category.description}</Text>
              </View>
              <Text style={styles.categoryImage}>{category.image}</Text>
            </View>

            {/* Применения в категории */}
            <View style={styles.applicationsSection}>
              <Text style={styles.subsectionTitle}>Бояу түрлері</Text>
              {category.applications.map((app, index) => (
                <View key={index} style={styles.applicationItem}>
                  <Text style={styles.applicationName}>{app.name}</Text>
                  <Text style={styles.applicationDescription}>{app.description}</Text>
                  <View style={styles.benefitsList}>
                    {app.benefits.map((benefit, benefitIndex) => (
                      <View key={benefitIndex} style={styles.benefitTag}>
                        <Text style={styles.benefitText}>{benefit}</Text>
                      </View>
                    ))}
                  </View>
                </View>
              ))}
            </View>

            {/* Преимущества категории */}
            <View style={styles.advantagesSection}>
              <Text style={styles.subsectionTitle}>Артықшылықтары</Text>
              <View style={styles.advantagesList}>
                {category.advantages.map((advantage, index) => (
                  <View key={index} style={styles.advantageTag}>
                    <Text style={styles.advantageIcon}>✓</Text>
                    <Text style={styles.advantageText}>{advantage}</Text>
                  </View>
                ))}
              </View>
            </View>
          </View>
        </View>
      ))}

      {/* Экологический аспект */}
      <View style={styles.section}>
        <View style={styles.ecoCard}>
          <Text style={styles.ecoTitle}>Экологиялық артықшылықтары</Text>
          <Text style={styles.ecoText}>
            Пенопластты бояу қалдықтарды пайдалы мақсатта қолданудың тамаша үлгісі.
            Бұл әдіс қалдықтарды азайтады, энергияны үнемдейді және табиғатты қорғайды.
          </Text>
          <View style={styles.ecoFeatures}>
            <View style={styles.ecoFeature}>
              <Text style={styles.ecoFeatureIcon}>♻️</Text>
              <Text style={styles.ecoFeatureText} numberOfLines={2}>Қалдықтарды азайту</Text>
            </View>
            <View style={styles.ecoFeature}>
              <Text style={styles.ecoFeatureIcon}>💰</Text>
              <Text style={styles.ecoFeatureText} numberOfLines={2}>Экономикалық тиімді</Text>
            </View>
            <View style={styles.ecoFeature}>
              <Text style={styles.ecoFeatureIcon}>🌱</Text>
              <Text style={styles.ecoFeatureText} numberOfLines={2}>Экологиялық таза</Text>
            </View>
          </View>
        </View>
      </View>

      {/* Практические рекомендации */}
      <View style={styles.section}>
        <View style={styles.recommendationCard}>
          <Text style={styles.recommendationTitle}>Практикалық ұсыныстар</Text>
          <View style={styles.recommendationList}>
            <View style={styles.recommendationItem}>
              <Text style={styles.recommendationIcon}>🎯</Text>
              <Text style={styles.recommendationText}>
                Көше тіректері үшін стандартты рецептураны қолданыңыз
              </Text>
            </View>
            <View style={styles.recommendationItem}>
              <Text style={styles.recommendationIcon}>⚡</Text>
              <Text style={styles.recommendationText}>
                Өнеркәсіптік объектілер үшін жоғары тығыздықты бояу қолданыңыз
              </Text>
            </View>
            <View style={styles.recommendationItem}>
              <Text style={styles.recommendationIcon}>🏛️</Text>
              <Text style={styles.recommendationText}>
                Тарихи объектілер үшін консервациялық әдістерді таңдаңыз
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
    backgroundColor: '#ED6C02',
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
  statsCard: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  statsTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#212121',
    marginBottom: 16,
    textAlign: 'center',
  },
  statItem: {
    marginBottom: 16,
  },
  statInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  statSector: {
    fontSize: 14,
    fontWeight: '600',
    color: '#212121',
  },
  statDescription: {
    fontSize: 12,
    color: '#666',
  },
  percentageBarContainer: {
    height: 20,
    backgroundColor: '#e5e5e5',
    borderRadius: 10,
    overflow: 'hidden',
    position: 'relative',
  },
  percentageBar: {
    height: '100%',
    backgroundColor: '#ED6C02',
    borderRadius: 10,
  },
  percentageText: {
    position: 'absolute',
    right: 8,
    top: 2,
    fontSize: 12,
    fontWeight: '600',
    color: '#212121',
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
  economyTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#212121',
    marginBottom: 16,
    textAlign: 'center',
  },
  economyItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f3f4f6',
  },
  economyInfo: {
    flex: 1,
  },
  economyParameter: {
    fontSize: 14,
    color: '#4b5563',
    marginBottom: 2,
  },
  economyValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#212121',
  },
  savingsBadge: {
    backgroundColor: '#4CAF50',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  savingsText: {
    fontSize: 12,
    color: 'white',
    fontWeight: 'bold',
  },
  categoryCard: {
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
  categoryHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  categoryIcon: {
    fontSize: 32,
    marginRight: 12,
  },
  categoryTitleContainer: {
    flex: 1,
  },
  categoryName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#212121',
    marginBottom: 4,
  },
  categoryDescription: {
    fontSize: 14,
    color: '#666',
    lineHeight: 18,
  },
  categoryImage: {
    fontSize: 32,
  },
  applicationsSection: {
    marginBottom: 16,
  },
  subsectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#212121',
    marginBottom: 12,
  },
  applicationItem: {
    backgroundColor: '#f8f9fa',
    padding: 16,
    borderRadius: 8,
    marginBottom: 12,
  },
  applicationName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#212121',
    marginBottom: 4,
  },
  applicationDescription: {
    fontSize: 13,
    color: '#666',
    marginBottom: 8,
    lineHeight: 16,
  },
  benefitsList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  benefitTag: {
    backgroundColor: '#E8F5E8',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  benefitText: {
    fontSize: 11,
    color: '#2E7D32',
    fontWeight: '500',
  },
  advantagesSection: {
    borderTopWidth: 1,
    borderTopColor: '#f3f4f6',
    paddingTop: 16,
  },
  advantagesList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  advantageTag: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f0f9ff',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  advantageIcon: {
    fontSize: 12,
    color: '#1976D2',
    marginRight: 4,
    fontWeight: 'bold',
  },
  advantageText: {
    fontSize: 12,
    color: '#1976D2',
    fontWeight: '500',
  },
  ecoCard: {
    backgroundColor: '#E8F5E8',
    padding: 20,
    borderRadius: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#2E7D32',
  },
  ecoTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2E7D32',
    marginBottom: 12,
    textAlign: 'center',
  },
  ecoText: {
    fontSize: 14,
    color: '#4b5563',
    lineHeight: 20,
    marginBottom: 16,
    textAlign: 'center',
  },
  ecoFeatures: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  ecoFeature: {
    alignItems: 'center',
    flexWrap: 'wrap',
    width: 100,
  },
  ecoFeatureIcon: {
    fontSize: 24,
    marginBottom: 4,
  },
  ecoFeatureText: {
    fontSize: 12,
    flexWrap: 'wrap',
    color: '#2E7D32',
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
    fontSize: 18,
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
  bottomSpacer: {
    height: 20,
  },
});