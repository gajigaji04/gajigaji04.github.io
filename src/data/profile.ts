/**
 * 프로필 데이터.
 *
 * ▸ 대괄호 [ ] 로 감싼 값과 `sample: true` 가 붙은 항목은 자리표시용 예시입니다.
 *   실제 정보로 바꾼 뒤 대괄호와 `sample` 을 지워 주세요.
 * ▸ 화면에는 예시 항목마다 "예시" 배지가 표시됩니다.
 */

export interface Sampled {
  /** true 면 자리표시용 예시 콘텐츠 */
  sample?: boolean;
}

export const SITE = {
  url: 'https://gajigaji04.github.io',
  title: 'gajigaji04',
  description: '백엔드 중심 풀스택 개발자 gajigaji04의 포트폴리오와 기술 블로그. 만든 것, 맡은 역할, 그 과정의 기술적 결정을 기록합니다.',
  lang: 'ko',
  repo: 'https://github.com/gajigaji04/gajigaji04.github.io',
} as const;

export const PROFILE = {
  handle: 'gajigaji04',
  github: 'gajigaji04',
  email: 'gajigaji04@gmail.com',
  avatar: '/assets/bio-photo.jpg',
  /** 홈 개요에 표시. 옆의 현재 시각은 항상 서울(KST) 기준 */
  location: 'Korea',

  /** 표시 이름. 비워 두면 한 줄 소개만 표시됩니다. */
  name: { value: '' } as Sampled & { value: string },
  headline: { value: '데이터 정합성과 장애 대응을 고민하는 백엔드 중심 풀스택 개발자' } as Sampled & { value: string },
  status: { value: '구직 중' },
  role: { value: 'Full-Stack Developer' },
  /** 이력서 PDF 경로. 예: '/resume.pdf' (public/resume.pdf 에 파일을 두세요). 비어 있으면 버튼이 "준비 중" 상태로 표시됩니다. */
  resumeUrl: '' as string,

  /** About — 한 줄씩 bullet 로 표시. **굵게** 로 감싼 부분은 강조됩니다. */
  about: {
    points: [
      '단순히 동작하는 기능을 넘어 **시스템의 안정성, 데이터 정합성, 성능**까지 고려하는 개발을 지향합니다.',
      '**Spring Boot 기반 MSA 프로젝트**에서 송금 기능을 설계·구현하며 트랜잭션, 동시성 제어, 멱등성 및 장애 복구 등 데이터 신뢰성과 관련된 문제를 다뤘습니다.',
      '**Java와 Spring 생태계**를 중심으로 백엔드 역량을 쌓고 있으며, React와 TypeScript 기반의 프론트엔드부터 Node.js 및 C 기반 Windows 애플리케이션까지 개발 경험을 확장하고 있습니다.',
      '협업 과정에서는 요구사항과 설계 의도를 명확하게 공유하고, **테스트와 문서화를 통한 검증 및 유지보수성**을 중요하게 생각합니다.',
    ],
  } as Sampled & { points: string[] },
};

/**
 * 기술 스택 — 카테고리별로 이름만 적으면 아이콘이 자동으로 붙습니다(simple-icons, 빌드 시 조회).
 * 아이콘이 없는 이름은 글자 표시로 대체됩니다. 이름 매칭 규칙과 별칭 추가는 src/lib/tech.ts 참고.
 *
 * 영역별로 실제 프로젝트에서 쓴 기술과 활용 경험 한 줄(desc). 숙련도 표시는 하지 않습니다 (2026-11-24 사용자 확정).
 */
export const STACK_IS_SAMPLE = false;

/** 블로그 노출. false 면 메뉴 · 홈 섹션 · 404 버튼 · RSS 아이콘에서 숨깁니다(글 페이지와 옛 URL 리다이렉트는 유지). 실제 글이 생기면 true */
export const SHOW_BLOG = true;
export const STACK: { category: string; desc: string; items: string[] }[] = [
  { category: 'Backend', desc: '트랜잭션 · 동시성 제어 · 인증/인가 · MSA', items: ['Java 21', 'Spring Boot', 'Spring Data JPA', 'Spring Security', 'Spring Cloud Gateway', 'Node.js'] },
  { category: 'Frontend', desc: 'UI 구현 · 상태 관리 · API 연동', items: ['React', 'TypeScript', 'Next.js', 'Vite'] },
  { category: 'Database & Messaging', desc: '데이터 정합성 · 멱등성 · 이벤트 처리', items: ['PostgreSQL', 'MySQL', 'Redis', 'Kafka'] },
  { category: 'Infra & Monitoring', desc: '컨테이너화 · CI/CD · 지표 모니터링', items: ['Docker', 'AWS', 'GitHub Actions', 'Prometheus', 'Grafana'] },
  { category: 'Testing', desc: '단위 · 통합 · 장애 · 부하 테스트', items: ['JUnit', 'Testcontainers', 'Vitest', 'k6'] },
];
