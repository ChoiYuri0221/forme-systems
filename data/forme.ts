export type FormeProduct = {
  slug: string;
  name: string;
  category: "Desk" | "Storage" | "Table" | "Partition";
  summary: string;
  description: string;
  price: number;
  image: string;
  alt: string;
  size: string;
  leadTime: string;
  materials: string;
  features: string[];
  options: string[];
};

export type FormeProject = {
  slug: string;
  title: string;
  sector: string;
  location: string;
  year: string;
  area: string;
  seats: string;
  summary: string;
  image: string;
  alt: string;
  challenge: string;
  solution: string;
  result: string;
  products: string[];
};

export const formeProducts: FormeProduct[] = [
  {
    slug: "axis-desk-system",
    name: "AXIS Desk System",
    category: "Desk",
    summary: "개인 업무부터 팀 단위 구성까지 확장되는 데스크 시스템",
    description: "하나의 프레임을 중심으로 상판, 스크린과 케이블 모듈을 조합합니다. 좌석이 늘거나 팀 구성이 달라져도 기존 부품을 활용해 다시 배치할 수 있습니다.",
    price: 680000,
    image: "/product-axis-desk.png",
    alt: "애쉬 우드 상판과 차콜 프레임으로 구성된 AXIS 데스크 시스템",
    size: "W1200–1800 × D700 × H720 mm",
    leadTime: "주문 후 3–4주",
    materials: "애쉬 무늬목, 분체도장 스틸, 재생 펠트",
    features: ["1인부터 벤치형 6인까지 확장", "상판 아래 케이블 트레이 기본 포함", "스크린과 액세서리 위치 변경 가능"],
    options: ["내추럴 애쉬", "웜 그레이", "차콜 블랙"],
  },
  {
    slug: "grid-storage",
    name: "GRID Storage",
    category: "Storage",
    summary: "공간과 수납 목적에 따라 조합하는 모듈형 스토리지",
    description: "오픈 선반, 슬라이딩 도어와 서랍을 동일한 그리드 안에서 선택합니다. 벽면 수납부터 공간을 나누는 낮은 캐비닛까지 유연하게 구성됩니다.",
    price: 420000,
    image: "/product-grid-storage.png",
    alt: "오픈 선반과 서랍을 조합한 GRID 수납 시스템",
    size: "W800–2400 × D400 × H740–1920 mm",
    leadTime: "주문 후 4–5주",
    materials: "애쉬 무늬목, 분체도장 스틸, 저압 멜라민",
    features: ["400mm 단위 모듈 조합", "오픈·도어·서랍 유닛 선택", "수평 조절이 가능한 베이스"],
    options: ["오픈 선반", "슬라이딩 도어", "3단 서랍"],
  },
  {
    slug: "frame-meeting-table",
    name: "FRAME Meeting Table",
    category: "Table",
    summary: "인원과 회의 방식에 맞춰 길이를 선택하는 테이블",
    description: "짧은 미팅부터 전사 워크숍까지 한 가지 구조로 대응합니다. 중앙 케이블 덕트와 전원 모듈을 숨겨 화면과 장비를 깔끔하게 연결할 수 있습니다.",
    price: 1200000,
    image: "/product-frame-table.png",
    alt: "여덟 명이 사용할 수 있는 FRAME 회의 테이블",
    size: "W1800–3600 × D1000–1200 × H720 mm",
    leadTime: "주문 후 4–5주",
    materials: "애쉬 무늬목, 분체도장 스틸",
    features: ["4–12인용 길이 선택", "매립형 전원·USB 모듈", "중앙 케이블 덕트와 점검 커버"],
    options: ["4인용", "8인용", "12인용"],
  },
  {
    slug: "arc-partition",
    name: "ARC Partition",
    category: "Partition",
    summary: "시선은 분리하면서 개방감을 유지하는 패브릭 파티션",
    description: "부드러운 모서리와 흡음 패브릭으로 열린 사무실의 시선과 소음을 줄입니다. 별도 공사 없이 옮겨 세울 수 있어 공간 변화에 빠르게 대응합니다.",
    price: 180000,
    image: "/product-arc-partition.png",
    alt: "세이지와 클레이 색상의 ARC 패브릭 파티션",
    size: "W800–1200 × D320 × H1200–1600 mm",
    leadTime: "주문 후 2–3주",
    materials: "재생 PET 흡음재, 패브릭, 분체도장 스틸",
    features: ["독립형 설치로 공사 불필요", "재생 PET 흡음 코어", "패브릭 커버 교체 가능"],
    options: ["세이지", "웜 그레이", "클레이"],
  },
];

export const formeProjects: FormeProject[] = [
  {
    slug: "hatch-lab",
    title: "HATCH LAB",
    sector: "Technology",
    location: "Seongsu, Seoul",
    year: "2026",
    area: "420㎡",
    seats: "48 seats",
    summary: "빠르게 변하는 프로젝트 팀을 위한 48석 모듈형 워크스페이스",
    image: "/project-hatch-lab.png",
    alt: "모듈형 데스크와 수납 가구로 구성한 HATCH LAB 오피스",
    challenge: "프로젝트마다 팀 규모가 달라 고정 좌석 배치로는 협업 방식의 변화를 따라가기 어려웠습니다.",
    solution: "AXIS 데스크를 4인 단위 클러스터로 구성하고 GRID 수납을 이동 가능한 경계로 활용했습니다. 집중 업무와 짧은 회의를 같은 층 안에서 전환할 수 있도록 동선을 열었습니다.",
    result: "전체 가구의 82%를 재배치 가능한 모듈로 구성해 증원과 팀 이동에 별도 공사를 최소화했습니다.",
    products: ["axis-desk-system", "grid-storage", "arc-partition"],
  },
  {
    slug: "mono-finance",
    title: "MONO FINANCE",
    sector: "Finance",
    location: "Yeouido, Seoul",
    year: "2026",
    area: "180㎡",
    seats: "18 seats",
    summary: "집중과 협업의 균형을 맞춘 임원 회의 공간",
    image: "/project-mono-finance.png",
    alt: "회의 테이블과 흡음 패널을 적용한 MONO FINANCE 회의실",
    challenge: "보안이 필요한 회의와 편안한 팀 협업이 같은 공간에서 이루어져야 했습니다.",
    solution: "FRAME 테이블을 중심으로 낮은 GRID 수납과 ARC 흡음 파티션을 배치했습니다. 시선은 정돈하면서 자연광과 개방감은 유지했습니다.",
    result: "하나의 회의실을 6인 집중 회의와 12인 워크숍 구성으로 전환할 수 있도록 만들었습니다.",
    products: ["frame-meeting-table", "grid-storage", "arc-partition"],
  },
];

export function getFormeProduct(slug: string) {
  return formeProducts.find((product) => product.slug === slug);
}

export function getFormeProject(slug: string) {
  return formeProjects.find((project) => project.slug === slug);
}

export function formatFormePrice(price: number) {
  return new Intl.NumberFormat("ko-KR").format(price);
}
