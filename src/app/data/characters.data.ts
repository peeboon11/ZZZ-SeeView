export interface CharacterDetail {
  slug: string;
  name: string;
  fullName: string;
  image: string;
  rank: 'S' | 'A';
  rankIcon: string;

  element: string;
  elementIcon: string;

  role: string;
  roleIcon: string;

  stats: {
    hp: number;
    atk: number;
    def: number;
    impact: number;
    critRate: string;
    critDmg: string;
    anomalyMastery: number;
    anomalyProficiency: number;
    penetration: number;
    energyRegen: number;
    ascensionMaterials?: {
      level: number;
      money: number;
      moneyIcon: string;
      itemName: string;
      itemIcon: string;
      amount: number;
    }[];
  };
}

export const CHARACTERS: CharacterDetail[] = [
  {
    slug: 'miyabi',
    name: 'Miyabi',
    fullName: 'Hoshimi Miyabi',
    image: '/assets/characters/Hoshimi Miyabi.png',
    rank: 'S',
    rankIcon: '/assets/icons/S Rank.png',
    element: 'Frost',
    elementIcon: '/assets/icons/Ice.png',

    role: 'Anomaly',
    roleIcon: '/assets/icons/Anomaly.png',

    stats: {
      hp: 7673,
      atk: 805,
      def: 606,
      impact: 86,
      critRate: '5%',
      critDmg: '50%',
      anomalyMastery: 20,
      anomalyProficiency: 15,
      penetration: 10,
      energyRegen: 5,
      ascensionMaterials: [
        {
          level: 10,
          money: 24000,
          moneyIcon: '/assets/materials/Denny.png',
          itemName: 'Basic Anomaly Certification Seal',
          itemIcon: '/assets/materials/BasicAnomaly.png',
          amount: 4,
        },
        {
          level: 20,
          money: 56000,
          moneyIcon: '/assets/materials/Denny.png',
          itemName: 'Advanced Anomaly Certification Seal',
          itemIcon: '/assets/materials/AdvancedAnomaly.png',
          amount: 12,
        },
        {
          level: 30,
          money: 120000,
          moneyIcon: '/assets/materials/Denny.png',
          itemName: 'Advanced Anomaly Certification Seal',
          itemIcon: '/assets/materials/AdvancedAnomaly.png',
          amount: 20,
        },
        {
          level: 40,
          money: 200000,
          moneyIcon: '/assets/materials/Denny.png',
          itemName: 'Controller Certification Seal',
          itemIcon: '/assets/materials/ControllerAnomaly.png',
          amount: 10,
        },
        {
          level: 50,
          money: 400000,
          moneyIcon: '/assets/materials/Denny.png',
          itemName: 'Controller Certification Seal',
          itemIcon: '/assets/materials/ControllerAnomaly.png',
          amount: 20,
        },
      ],
    },
  },
  {
    slug: 'jane',
    name: 'Jane',
    fullName: 'Jane Doe',
    image: '/assets/characters/Jane Doe.png',
    rank: 'S',
    rankIcon: '/assets/icons/S Rank.png',

    element: 'Physical',
    elementIcon: '/assets/icons/Physical.png',

    role: 'Attack',
    roleIcon: '/assets/icons/Attack.png',

    stats: {
      hp: 7788,
      atk: 881,
      def: 600,
      impact: 86,
      critRate: '5%',
      critDmg: '50%',
      anomalyMastery: 20,
      anomalyProficiency: 15,
      penetration: 10,
      energyRegen: 5,
      ascensionMaterials: [
        {
          level: 10,
          money: 24000,
          moneyIcon: '/assets/materials/Denny.png',
          itemName: 'Basic Anomaly Certification Seal',
          itemIcon: '/assets/materials/BasicAnomaly.png',
          amount: 4,
        },
        {
          level: 20,
          money: 56000,
          moneyIcon: '/assets/materials/Denny.png',
          itemName: 'Advanced Anomaly Certification Seal',
          itemIcon: '/assets/materials/AdvancedAnomaly.png',
          amount: 12,
        },
        {
          level: 30,
          money: 120000,
          moneyIcon: '/assets/materials/Denny.png',
          itemName: 'Advanced Anomaly Certification Seal',
          itemIcon: '/assets/materials/AdvancedAnomaly.png',
          amount: 20,
        },
        {
          level: 40,
          money: 200000,
          moneyIcon: '/assets/materials/Denny.png',
          itemName: 'Controller Certification Seal',
          itemIcon: '/assets/materials/ControllerAnomaly.png',
          amount: 10,
        },
        {
          level: 50,
          money: 400000,
          moneyIcon: '/assets/materials/Denny.png',
          itemName: 'Controller Certification Seal',
          itemIcon: '/assets/materials/ControllerAnomaly.png',
          amount: 20,
        },
      ],
    },
  },
];
