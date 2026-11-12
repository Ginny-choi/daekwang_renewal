import { getLocale, stripLocale } from './routing.js';

export function pageMetadata(pathname, products) {
  const locale = getLocale(pathname);
  const path = stripLocale(pathname);
  const product = products.find(item => path === `/products/${item.id}`);
  const pages = locale === 'en'
    ? { '/': 'Pest Control Products', '/about': 'About Us', '/products': 'Products', '/pests': 'Pest Information', '/support': 'Customer Center' }
    : { '/': '해충 방제 제품 제조', '/about': '회사소개', '/products': '제품소개', '/pests': '해충 정보', '/support': '고객센터' };
  const company = locale === 'en' ? 'Daekwang Industrial' : '대광산업';
  const title = `${product?.title || pages[path] || pages['/']} | ${company}`;
  const description = product?.description || (locale === 'en'
    ? 'Daekwang Industrial has manufactured insect traps and adhesive roll traps since 1990, including OEM production based on in-house adhesive technology.'
    : '대광산업 | 1990년부터 운영. 자체 개발 접착 기술 기반 포충기·끈끈이 롤트랩 제조 및 OEM 생산.');
  return { locale, title, description };
}
