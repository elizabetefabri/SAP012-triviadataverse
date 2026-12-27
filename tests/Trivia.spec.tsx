import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Trivia } from '@/components/Trivia';
import { QUESTIONS } from '@/data/questions';

const button = (name: string) => screen.getByRole('button', { name });
const answerOf = (text: string | null) => QUESTIONS.find((q) => q.text === text)!.answer;

async function start(name = 'Ana') {
  render(<Trivia />);
  await userEvent.type(screen.getByLabelText('Informe seu nome:'), name);
  await userEvent.click(button('Vamos jogar?'));
}

async function choose(right: boolean) {
  const answer = answerOf(screen.getByRole('heading', { level: 2 }).textContent);
  const options = screen.getAllByRole<HTMLInputElement>('radio');
  await userEvent.click(options.find((o) => (o.value === answer) === right)!);
  await userEvent.click(button('Mostre a resposta'));
}

describe('Trivia', () => {
  beforeEach(() => localStorage.clear());

  it('pede o nome antes de começar', async () => {
    render(<Trivia />);
    await userEvent.click(button('Vamos jogar?'));
    expect(screen.getByRole('status')).toHaveTextContent('Ops, digite seu nome.');
    await userEvent.click(button('Salvar'));
    expect(screen.getByRole('status')).toHaveTextContent('Ops, digite seu nome.');
    await userEvent.type(screen.getByLabelText('Informe seu nome:'), 'Ana{Enter}');
    expect(screen.getByRole('status')).toHaveTextContent('Olá, Ana!');
  });

  it('só deixa conferir com uma alternativa marcada', async () => {
    await start();
    expect(screen.getByText('Pergunta 1 de 10')).toBeInTheDocument();
    expect(screen.getAllByRole('radio')).toHaveLength(4);
    expect(button('Mostre a resposta')).toBeDisabled();
  });

  it('avisa o acerto e, no erro, mostra a resposta certa', async () => {
    await start();
    await choose(true);
    expect(screen.getByRole('status')).toHaveTextContent('Acertou!');
    await userEvent.click(button('Próxima pergunta'));
    const answer = answerOf(screen.getByRole('heading', { level: 2 }).textContent);
    await choose(false);
    expect(screen.getByRole('status')).toHaveTextContent(`Errou. A resposta é: ${answer}`);
  });

  it('joga até o fim, mostra o ranking e recomeça', async () => {
    await start();
    for (let i = 1; i <= QUESTIONS.length; i++) {
      await choose(i > 1);
      await userEvent.click(button(i === QUESTIONS.length ? 'Ver resultado' : 'Próxima pergunta'));
    }
    expect(screen.getByRole('heading', { level: 2 })).toHaveTextContent(
      'Ana, você acertou 9 de 10 perguntas.',
    );
    expect(screen.getByRole('listitem')).toHaveTextContent('Ana: 9 de 10');
    await userEvent.click(button('Jogar novamente'));
    expect(screen.getByLabelText('Informe seu nome:')).toHaveValue('Ana');
  });
});
