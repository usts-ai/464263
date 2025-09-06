export const recentRequestsData = [
  {
    id: "REQ-2023-0453",
    title: "Plans cadastraux zone Guéliz 1995",
    department: "Urbanisme",
    requestor: "Laila Benali",
    date: "06/09/2025",
    status: "pending"
  },
  {
    id: "REQ-2023-0452",
    title: "Délibérations conseil 2018-2019",
    department: "Secrétariat général",
    requestor: "Karim El Fassi",
    date: "05/09/2025",
    status: "approved"
  },
  {
    id: "REQ-2023-0451",
    title: "Budget prévisionnel 2020",
    department: "Finances",
    requestor: "Mohamed Radi",
    date: "05/09/2025",
    status: "approved"
  },
  {
    id: "REQ-2023-0450",
    title: "Contrats fournisseurs 2022",
    department: "Marchés publics",
    requestor: "Younes Alaoui",
    date: "04/09/2025",
    status: "rejected"
  },
  {
    id: "REQ-2023-0449",
    title: "Permis de construire Hivernage 2021",
    department: "Urbanisme",
    requestor: "Fatima Zahra Mansouri",
    date: "04/09/2025",
    status: "pending"
  }
];

export const archiveRoomsData = [
  {
    id: "room-A1",
    name: "Salle A1",
    capacity: "200 mètres linéaires",
    usagePercentage: 75,
    totalItems: 1850
  },
  {
    id: "room-A2",
    name: "Salle A2",
    capacity: "150 mètres linéaires",
    usagePercentage: 92,
    totalItems: 1430
  },
  {
    id: "room-B1",
    name: "Salle B1",
    capacity: "180 mètres linéaires",
    usagePercentage: 45,
    totalItems: 920
  },
  {
    id: "room-B2",
    name: "Salle B2",
    capacity: "180 mètres linéaires",
    usagePercentage: 60,
    totalItems: 1080
  },
  {
    id: "room-C1",
    name: "Salle C1",
    capacity: "220 mètres linéaires",
    usagePercentage: 30,
    totalItems: 650
  },
  {
    id: "room-C2",
    name: "Salle C2",
    capacity: "220 mètres linéaires",
    usagePercentage: 20,
    totalItems: 420
  }
];

export const documentTypeData = [
  { name: "Administratif", value: 35 },
  { name: "Urbanisme", value: 25 },
  { name: "Finances", value: 20 },
  { name: "Juridique", value: 15 },
  { name: "Ressources Humaines", value: 5 }
];

export const monthlyArchiveData = [
  { month: "Jan", documents: 140 },
  { month: "Fév", documents: 120 },
  { month: "Mar", documents: 180 },
  { month: "Avr", documents: 165 },
  { month: "Mai", documents: 210 },
  { month: "Juin", documents: 190 },
  { month: "Juil", documents: 170 },
  { month: "Août", documents: 120 },
  { month: "Sep", documents: 230 },
  { month: "Oct", documents: 0 },
  { month: "Nov", documents: 0 },
  { month: "Déc", documents: 0 }
];

export const recentActivitiesData = [
  {
    id: 1,
    user: "Souad El Alami",
    action: "a ajouté un nouveau versement",
    department: "Urbanisme",
    time: "Il y a 10 minutes",
    icon: "archive"
  },
  {
    id: 2,
    user: "Youssef Tazi",
    action: "a approuvé une demande de consultation",
    department: "Secrétariat",
    time: "Il y a 25 minutes",
    icon: "check"
  },
  {
    id: 3,
    user: "Latifa Moukrim",
    action: "a modifié l'emplacement des documents",
    department: "Archives",
    time: "Il y a 42 minutes",
    icon: "map"
  },
  {
    id: 4,
    user: "Karim Bennani",
    action: "a rejeté une demande d'accès",
    department: "Direction",
    time: "Il y a 1 heure",
    icon: "times"
  }
];

export const storageUsageData = {
  current: 6350,
  total: 8000,
  percentage: 79.4
};

export const documentsByYearData = [
  {
    year: "2020",
    documents: 1540
  },
  {
    year: "2021",
    documents: 1820
  },
  {
    year: "2022",
    documents: 2150
  },
  {
    year: "2023",
    documents: 2480
  },
  {
    year: "2024",
    documents: 2750
  },
  {
    year: "2025",
    documents: 2170
  }
];

export const quickStatsData = [
  {
    title: "Total des archives",
    value: "6,350",
    change: {
      value: "8.2% ce mois",
      positive: true
    }
  },
  {
    title: "Demandes en attente",
    value: "24",
    change: {
      value: "12% cette semaine",
      positive: false
    }
  },
  {
    title: "Versements à venir",
    value: "12",
    change: {
      value: "3 nouveaux",
      positive: true
    }
  },
  {
    title: "Espace disponible",
    value: "20.6%",
    change: {
      value: "1.2% utilisé ce mois",
      positive: true
    }
  }
];
