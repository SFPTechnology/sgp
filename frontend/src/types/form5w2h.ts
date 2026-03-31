/**
 * Form5W2H - Data Types
 * Defines TypeScript interfaces for 5W2H form component
 */

export interface Form5W2HData {
  /** O quê - What (max 500 chars) */
  what: string;

  /** Por quê - Why (max 1000 chars) */
  why: string;

  /** Quando - When: Start date */
  startDate: Date;

  /** Quando - When: End date */
  endDate: Date;

  /** Onde - Where (max 200 chars) */
  where: string;

  /** Quem - Who (stakeholders array) */
  who: string[];

  /** Como - How (max 500 chars) */
  how: string;

  /** Quanto - How Much (USD amount) */
  howMuch: number;
}

export interface Form5W2HProps {
  /** Submit handler receives completed form data */
  onSubmit: (data: Form5W2HData) => void | Promise<void>;

  /** Optional pre-filled data for edit mode */
  initialData?: Partial<Form5W2HData>;

  /** Loading state (disables form during submission) */
  isLoading?: boolean;

  /** Optional cancel handler */
  onCancel?: () => void;
}

export interface Form5W2HValidationError {
  field: keyof Form5W2HData;
  message: string;
}

/** Default stakeholder options for WHO field */
export const DEFAULT_STAKEHOLDERS = ['CEO', 'CTO', 'PM', 'Sales Manager'];
