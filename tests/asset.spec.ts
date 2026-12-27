import { asset } from '@/lib/asset';

afterEach(() => delete process.env.NEXT_PUBLIC_BASE_PATH);

it('põe o caminho do GitHub Pages só em arquivos do projeto', () => {
  expect(asset('/img/a.png')).toBe('/img/a.png');
  process.env.NEXT_PUBLIC_BASE_PATH = '/projeto';
  expect(asset('/img/a.png')).toBe('/projeto/img/a.png');
  expect(asset('https://a.com/a.png')).toBe('https://a.com/a.png');
});
