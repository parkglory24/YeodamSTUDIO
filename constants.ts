
import { Project, SiteSettings } from './types';

export const INITIAL_PROJECTS: Project[] = [
  {
    id: '1',
    title: '정적의 순간 (Moments of Stillness)',
    category: 'Documentary',
    client: 'Seoul Arts Council',
    videoUrl: 'https://player.vimeo.com/video/123456789',
    thumbnail: 'https://picsum.photos/seed/yeodam1/1200/800',
    description: '도시의 소음 속에서 발견한 고요한 순간들을 담아낸 다큐멘터리 필름입니다.',
    featured: true,
  },
  {
    id: '2',
    title: '도시의 리듬 (Urban Rhythm)',
    category: 'Commercial',
    client: 'Global Tech Co.',
    videoUrl: 'https://player.vimeo.com/video/987654321',
    thumbnail: 'https://picsum.photos/seed/yeodam2/1200/800',
    description: '현대 도시의 역동적인 에너지를 감각적인 영상미로 표현한 브랜드 필름입니다.',
    featured: true,
  },
  {
    id: '3',
    title: '푸른 잔상 (Blue Afterimage)',
    category: 'Music Video',
    client: 'Indigo Records',
    videoUrl: 'https://player.vimeo.com/video/555444333',
    thumbnail: 'https://picsum.photos/seed/yeodam3/1200/800',
    description: '몽환적인 사운드에 맞춘 실험적인 비주얼 아트 뮤직비디오입니다.',
    featured: false,
  },
  {
    id: '4',
    title: '빛의 궤적 (Trace of Light)',
    category: 'Commercial',
    client: 'Luxury Watch Brand',
    videoUrl: 'https://player.vimeo.com/video/111222333',
    thumbnail: 'https://picsum.photos/seed/yeodam4/1200/800',
    description: '시간의 흐름을 빛의 움직임으로 시각화한 프리미엄 광고 영상입니다.',
    featured: true,
  }
];

export const INITIAL_SETTINGS: SiteSettings = {
  siteTitle: '여담스튜디오 (Yeodam Studio)',
  email: 'contact@yeodam.com',
  phone: '02-1234-5678',
  instagram: 'https://instagram.com/yeodam',
  vimeo: 'https://vimeo.com/yeodam',
  youtube: 'https://youtube.com/yeodam',
  philosophy: '우리는 평범한 일상 너머의 "여담"에 주목합니다. 기술적인 정교함과 깊은 서사가 만나는 지점에서, 잊히지 않는 시각적 경험을 창조합니다.'
};
