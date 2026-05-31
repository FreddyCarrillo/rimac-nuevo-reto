import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { PlanCard } from './PlanCard';
import type { ApiPlan } from '@/types/quote';

const PLAN: ApiPlan = {
  name: 'Plan en Casa',
  price: 39,
  description: [
    'Médico general a domicilio por S/20.',
    'Videoconsulta 100% en medicina general.',
  ],
  age: 60,
};

describe('<PlanCard />', () => {
  it('muestra nombre, bullets y precio sin descuento cuando target=self', () => {
    render(<PlanCard plan={PLAN} target="self" onSelect={() => {}} />);

    expect(screen.getByText('Plan en Casa')).toBeInTheDocument();
    expect(screen.getByText('Médico general a domicilio por S/20.')).toBeInTheDocument();
    expect(screen.getByText('$39 al mes')).toBeInTheDocument();
    // No hay precio tachado
    expect(screen.queryByText(/antes/)).not.toBeInTheDocument();
  });

  it('aplica 5% de descuento y muestra precio tachado cuando target=other', () => {
    render(<PlanCard plan={PLAN} target="other" onSelect={() => {}} />);

    expect(screen.getByText('$39 antes')).toBeInTheDocument();
    expect(screen.getByText('$37.05 al mes')).toBeInTheDocument();
  });

  it('muestra el badge "Plan recomendado" cuando recommended=true', () => {
    render(<PlanCard plan={PLAN} target="self" recommended onSelect={() => {}} />);
    expect(screen.getByText('Plan recomendado')).toBeInTheDocument();
  });

  it('no muestra el badge "Plan recomendado" por defecto', () => {
    render(<PlanCard plan={PLAN} target="self" onSelect={() => {}} />);
    expect(screen.queryByText('Plan recomendado')).not.toBeInTheDocument();
  });

  it('llama onSelect con el plan al hacer click en "Seleccionar Plan"', async () => {
    const onSelect = vi.fn();
    const user = userEvent.setup();
    render(<PlanCard plan={PLAN} target="self" onSelect={onSelect} />);

    await user.click(screen.getByRole('button', { name: /seleccionar plan/i }));

    expect(onSelect).toHaveBeenCalledTimes(1);
    expect(onSelect).toHaveBeenCalledWith(PLAN);
  });
});
