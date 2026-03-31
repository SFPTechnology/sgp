import { describe, it, expect, vi } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Form5W2H from './Form5W2H';

describe('Form5W2H Component', () => {
  const mockOnSubmit = vi.fn();
  const mockOnCancel = vi.fn();

  it('renders all 7 input fields', () => {
    render(<Form5W2H onSubmit={mockOnSubmit} onCancel={mockOnCancel} />);
    
    expect(screen.getByLabelText(/What/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Why/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Start Date/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/End Date/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Where/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Who/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/How/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/How Much/i)).toBeInTheDocument();
  });

  it('validates required fields on submit', async () => {
    const user = userEvent.setup();
    render(<Form5W2H onSubmit={mockOnSubmit} onCancel={mockOnCancel} />);
    
    const submitButton = screen.getByRole('button', { name: /Submit/i });
    await user.click(submitButton);

    await waitFor(() => {
      expect(screen.getByText(/required/i)).toBeInTheDocument();
    });
  });

  it('validates date range end >= start', async () => {
    const user = userEvent.setup();
    render(<Form5W2H onSubmit={mockOnSubmit} onCancel={mockOnCancel} />);
    
    const whatField = screen.getByLabelText(/What/i);
    const whyField = screen.getByLabelText(/Why/i);
    const whereField = screen.getByLabelText(/Where/i);
    const whoField = screen.getByLabelText(/Who/i);
    const howField = screen.getByLabelText(/How/i);
    const howMuchField = screen.getByLabelText(/How Much/i);

    await user.type(whatField, 'Test');
    await user.type(whyField, 'Test');
    await user.type(whereField, 'Test');
    await user.selectOptions(whoField, 'CEO');
    await user.type(howField, 'Test');
    await user.type(howMuchField, '1000');

    const startDate = screen.getByLabelText(/Start Date/i);
    const endDate = screen.getByLabelText(/End Date/i);
    
    await user.clear(startDate);
    await user.type(startDate, '2025-12-31');
    await user.clear(endDate);
    await user.type(endDate, '2025-01-01');

    const submitButton = screen.getByRole('button', { name: /Submit/i });
    await user.click(submitButton);

    await waitFor(() => {
      expect(screen.getByText(/End date must be greater/i)).toBeInTheDocument();
    });
  });

  it('calls onSubmit with valid data', async () => {
    const user = userEvent.setup();
    render(<Form5W2H onSubmit={mockOnSubmit} onCancel={mockOnCancel} />);
    
    const whatField = screen.getByLabelText(/What/i);
    const whyField = screen.getByLabelText(/Why/i);
    const whereField = screen.getByLabelText(/Where/i);
    const whoField = screen.getByLabelText(/Who/i);
    const howField = screen.getByLabelText(/How/i);
    const howMuchField = screen.getByLabelText(/How Much/i);

    await user.type(whatField, 'Project A');
    await user.type(whyField, 'Business reason');
    await user.type(whereField, 'Remote');
    await user.selectOptions(whoField, 'CEO');
    await user.type(howField, 'Agile approach');
    await user.type(howMuchField, '50000');

    const submitButton = screen.getByRole('button', { name: /Submit/i });
    await user.click(submitButton);

    await waitFor(() => {
      expect(mockOnSubmit).toHaveBeenCalled();
    });
  });

  it('calls onCancel when cancel clicked', async () => {
    const user = userEvent.setup();
    render(<Form5W2H onSubmit={mockOnSubmit} onCancel={mockOnCancel} />);
    
    const cancelButton = screen.getByRole('button', { name: /Cancel/i });
    await user.click(cancelButton);

    expect(mockOnCancel).toHaveBeenCalled();
  });

  it('pre-fills form with initialData', () => {
    render(
      <Form5W2H 
        onSubmit={mockOnSubmit} 
        onCancel={mockOnCancel}
        initialData={{ what: 'Initial Project', why: 'Initial Reason' }}
      />
    );
    
    expect((screen.getByLabelText(/What/i) as HTMLTextAreaElement).value).toBe('Initial Project');
    expect((screen.getByLabelText(/Why/i) as HTMLTextAreaElement).value).toBe('Initial Reason');
  });

  it('disables form when isLoading is true', () => {
    render(<Form5W2H onSubmit={mockOnSubmit} onCancel={mockOnCancel} isLoading={true} />);
    
    expect((screen.getByLabelText(/What/i) as HTMLTextAreaElement).disabled).toBe(true);
    expect((screen.getByLabelText(/How Much/i) as HTMLInputElement).disabled).toBe(true);
  });
});
