export const menus = [
  {
    id: '1',
    name: '아메리카노',
    category: '커피',
    price: 4500,
    description: '깊고 진한 에스프레소에 정수된 물을 더한 루나 카페의 시그니처 아메리카노입니다.',
  },
  {
    id: '2',
    name: '카페 라떼',
    category: '커피',
    price: 5000,
    description: '부드러운 스팀 밀크와 고소한 에스프레소가 조화롭게 어우러진 클래식 라떼입니다.',
  },
  {
    id: '3',
    name: '바닐라 빈 라떼',
    category: '커피',
    price: 5500,
    description: '천연 바닐라 빈 시럽을 사용해 은은하고 고급스러운 단맛을 살린 라떼입니다.',
  },
  {
    id: '4',
    name: '말차 크림 라떼',
    category: '논커피',
    price: 6000,
    description: '제주산 유기농 말차와 쫀득한 우유 크림이 올라간 진한 풍미의 음료입니다.',
  },
  {
    id: '5',
    name: '티라미수 케이크',
    category: '디저트',
    price: 6500,
    description: '에스프레소에 적신 시트와 마스카포네 치즈 크림이 어우러진 수제 디저트입니다.',
  },
  {
    id: '6',
    name: '플레인 크로와상',
    category: '디저트',
    price: 4200,
    description: '프랑스산 버터를 사용해 겉은 바삭하고 속은 촉촉하게 구워낸 페이스트리입니다.',
  },
];

export async function getMenus() {
  'use cache';
  return menus;
}

export async function getMenuById(id) {
  'use cache';
  return menus.find((item) => item.id === String(id)) || null;
}
