
const downloads = [
  {
    id: 'libreoffice',
    name: 'LibreOffice',
    category: 'officeTools',
    description: {
      fr: 'Suite bureautique gratuite pour créer des documents, des feuilles de calcul et des présentations.',
      en: 'Free office suite for creating documents, spreadsheets and presentations.'
    },
    platform: 'Windows 10 / 11',
    license: 'free',
    processor: 'Processeur 1 GHz ou supérieur',
    ram: '2 Go',
    storage: 'Environ 1,5 Go',
    officialUrl: 'https://www.libreoffice.org/download/download-libreoffice/'
  },
  {
    id: 'vlc',
    name: 'VLC Media Player',
    category: 'multimedia',
    description: {
      fr: 'Lecteur multimédia capable de lire de nombreux formats audio et vidéo.',
      en: 'Media player capable of playing many audio and video formats.'
    },
    platform: 'Windows 10 / 11',
    license: 'free',
    processor: 'Processeur 1 GHz ou supérieur',
    ram: '2 Go',
    storage: 'Environ 200 Mo',
    officialUrl: 'https://www.videolan.org/vlc/'
  },
  {
    id: 'audacity',
    name: 'Audacity',
    category: 'multimedia',
    description: {
      fr: 'Logiciel d’enregistrement et de montage audio.',
      en: 'Audio recording and editing software.'
    },
    platform: 'Windows 10 / 11',
    license: 'free',
    processor: 'Processeur multicœur recommandé',
    ram: '4 Go recommandés',
    storage: '500 Mo disponibles',
    officialUrl: 'https://www.audacityteam.org/download/'
  },
  {
    id: '7zip',
    name: '7-Zip',
    category: 'compression',
    description: {
      fr: 'Outil de compression et de décompression de fichiers et d’archives.',
      en: 'File and archive compression and extraction tool.'
    },
    platform: 'Windows 10 / 11',
    license: 'free',
    processor: 'Processeur compatible Windows',
    ram: '2 Go',
    storage: '50 Mo disponibles',
    officialUrl: 'https://www.7-zip.org/'
  },
  {
    id: 'chrome',
    name: 'Google Chrome',
    category: 'browsers',
    description: {
      fr: 'Navigateur web pour consulter des sites et utiliser des applications en ligne.',
      en: 'Web browser for browsing websites and using online applications.'
    },
    platform: 'Windows 10 / 11',
    license: 'free',
    processor: 'Processeur compatible Windows',
    ram: '4 Go recommandés',
    storage: '500 Mo disponibles',
    officialUrl: 'https://www.google.com/chrome/'
  },
  {
    id: 'firefox',
    name: 'Mozilla Firefox',
    category: 'browsers',
    description: {
      fr: 'Navigateur web axé sur la confidentialité et la personnalisation.',
      en: 'Web browser focused on privacy and customization.'
    },
    platform: 'Windows 10 / 11',
    license: 'free',
    processor: 'Processeur compatible Windows',
    ram: '4 Go recommandés',
    storage: '500 Mo disponibles',
    officialUrl: 'https://www.mozilla.org/firefox/new/'
  },
  {
    id: 'vscode',
    name: 'Visual Studio Code',
    category: 'development',
    description: {
      fr: 'Éditeur de code pour le développement web et logiciel.',
      en: 'Code editor for web and software development.'
    },
    platform: 'Windows 10 / 11',
    license: 'free',
    processor: 'Processeur 1,6 GHz ou supérieur',
    ram: '4 Go recommandés',
    storage: '1 Go disponible',
    officialUrl: 'https://code.visualstudio.com/download'
  },
  {
    id: 'git',
    name: 'Git',
    category: 'development',
    description: {
      fr: 'Système de gestion de versions pour suivre et organiser les modifications du code.',
      en: 'Version control system for tracking and managing code changes.'
    },
    platform: 'Windows 10 / 11',
    license: 'free',
    processor: 'Processeur compatible Windows',
    ram: '2 Go',
    storage: '200 Mo disponibles',
    officialUrl: 'https://git-scm.com/downloads'
  },
  {
    id: 'python',
    name: 'Python',
    category: 'development',
    description: {
      fr: 'Langage de programmation polyvalent utilisé notamment en développement et en analyse de données.',
      en: 'Versatile programming language used in software development and data analysis.'
    },
    platform: 'Windows 10 / 11',
    license: 'free',
    processor: 'Processeur compatible Windows',
    ram: '4 Go recommandés',
    storage: '1 Go disponible',
    officialUrl: 'https://www.python.org/downloads/'
  },
  {
    id: 'intel-driver',
    name: 'Intel Driver & Support Assistant',
    category: 'drivers',
    description: {
      fr: 'Outil permettant de détecter et de rechercher des mises à jour pour certains composants Intel.',
      en: 'Tool for detecting and checking updates for supported Intel components.'
    },
    platform: 'Windows 10 / 11',
    license: 'free',
    processor: 'Processeur Intel compatible',
    ram: '4 Go recommandés',
    storage: '500 Mo disponibles',
    officialUrl: 'https://www.intel.com/content/www/us/en/support/detect.html'
  },
  {
    id: 'nvidia-driver',
    name: 'NVIDIA Drivers',
    category: 'drivers',
    description: {
      fr: 'Pilotes officiels pour les cartes graphiques NVIDIA compatibles.',
      en: 'Official drivers for supported NVIDIA graphics cards.'
    },
    platform: 'Windows 10 / 11',
    license: 'free',
    processor: 'Selon la carte graphique',
    ram: 'Selon le modèle',
    storage: 'Selon le pilote',
    officialUrl: 'https://www.nvidia.com/Download/index.aspx'
  },
  {
    id: 'autocad',
    name: 'AutoCAD',
    category: 'civilEngineering',
    description: {
      fr: 'Logiciel de conception et de dessin assistés par ordinateur, utilisé notamment en architecture et en génie civil.',
      en: 'Computer-aided design software used in architecture and civil engineering.'
    },
    platform: 'Windows 10 / 11 64 bits',
    license: 'paid',
    processor: 'Processeur 2,5 à 2,9 GHz minimum selon version',
    ram: '8 Go minimum selon version',
    storage: '10 Go ou plus selon version',
    officialUrl: 'https://www.autodesk.com/products/autocad/free-trial'
  },
  {
    id: 'revit',
    name: 'Autodesk Revit',
    category: 'civilEngineering',
    description: {
      fr: 'Logiciel de modélisation des informations du bâtiment (BIM).',
      en: 'Building Information Modeling (BIM) software.'
    },
    platform: 'Windows 10 / 11 64 bits',
    license: 'paid',
    processor: 'Processeur multicœur 2,5 GHz ou supérieur',
    ram: '16 Go recommandés',
    storage: '30 Go ou plus selon version',
    officialUrl: 'https://www.autodesk.com/products/revit/free-trial'
  },
  {
    id: 'gimp',
    name: 'GIMP',
    category: 'designTools',
    description: {
      fr: 'Logiciel libre de retouche photo et de création graphique.',
      en: 'Free software for photo editing and graphic design.'
    },
    platform: 'Windows 10 / 11',
    license: 'free',
    processor: 'Processeur multicœur recommandé',
    ram: '8 Go recommandés',
    storage: '1 Go disponible',
    officialUrl: 'https://www.gimp.org/downloads/'
  },
  {
    id: 'inkscape',
    name: 'Inkscape',
    category: 'designTools',
    description: {
      fr: 'Logiciel de création graphique vectorielle pour réaliser des illustrations et des logos.',
      en: 'Vector graphics software for creating illustrations and logos.'
    },
    platform: 'Windows 10 / 11',
    license: 'free',
    processor: 'Processeur compatible Windows',
    ram: '4 Go recommandés',
    storage: '1 Go disponible',
    officialUrl: 'https://inkscape.org/release/'
  }
]

export default downloads
