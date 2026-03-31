/**
 * Form5W2H Component
 * React Hook Form + Zod validated 5W2H questions form
 */

import React from 'react';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Form5W2HSchema } from '../schemas/form5w2h.schema';
import { Form5W2HData, Form5W2HProps, DEFAULT_STAKEHOLDERS } from '../types/form5w2h';

const Form5W2H: React.FC<Form5W2HProps> = ({
  onSubmit,
  initialData,
  isLoading = false,
  onCancel,
}) => {
  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<Form5W2HData>({
    resolver: zodResolver(Form5W2HSchema),
    defaultValues: initialData || {
      what: '',
      why: '',
      startDate: new Date(),
      endDate: new Date(),
      where: '',
      who: [],
      how: '',
      howMuch: 0,
    },
  });

  React.useEffect(() => {
    if (initialData) {
      reset(initialData);
    }
  }, [initialData, reset]);

  const onSubmitHandler = async (data: Form5W2HData) => {
    try {
      await onSubmit(data);
    } catch (error) {
      console.error('Form submission error:', error);
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmitHandler)}
      className="space-y-6 bg-white p-8 rounded-lg shadow"
    >
      <h2 className="text-2xl font-bold text-gray-900 mb-6">5W2H Project Scope</h2>

      <div>
        <label htmlFor="what" className="block text-sm font-medium text-gray-700">
          What (O que) *
        </label>
        <textarea
          id="what"
          {...register('what')}
          maxLength={500}
          disabled={isLoading}
          className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
          placeholder="Describe what the project is about"
          rows={3}
        />
        {errors.what && <p className="mt-1 text-sm text-red-600">{errors.what.message}</p>}
      </div>

      <div>
        <label htmlFor="why" className="block text-sm font-medium text-gray-700">
          Why (Por que) *
        </label>
        <textarea
          id="why"
          {...register('why')}
          maxLength={1000}
          disabled={isLoading}
          className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
          placeholder="Explain why this project is important"
          rows={4}
        />
        {errors.why && <p className="mt-1 text-sm text-red-600">{errors.why.message}</p>}
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label htmlFor="startDate" className="block text-sm font-medium text-gray-700">
            Start Date (Inicio) *
          </label>
          <input
            id="startDate"
            type="date"
            {...register('startDate', { valueAsDate: true })}
            disabled={isLoading}
            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500"
          />
          {errors.startDate && <p className="mt-1 text-sm text-red-600">{errors.startDate.message}</p>}
        </div>

        <div>
          <label htmlFor="endDate" className="block text-sm font-medium text-gray-700">
            End Date (Fim) *
          </label>
          <input
            id="endDate"
            type="date"
            {...register('endDate', { valueAsDate: true })}
            disabled={isLoading}
            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500"
          />
          {errors.endDate && <p className="mt-1 text-sm text-red-600">{errors.endDate.message}</p>}
        </div>
      </div>

      <div>
        <label htmlFor="where" className="block text-sm font-medium text-gray-700">
          Where (Onde) *
        </label>
        <input
          id="where"
          type="text"
          {...register('where')}
          maxLength={200}
          disabled={isLoading}
          className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500"
          placeholder="Location or geographical scope"
        />
        {errors.where && <p className="mt-1 text-sm text-red-600">{errors.where.message}</p>}
      </div>

      <div>
        <label htmlFor="who" className="block text-sm font-medium text-gray-700">
          Who (Quem) - Stakeholders *
        </label>
        <Controller
          name="who"
          control={control}
          render={({ field }) => (
            <select
              {...field}
              multiple
              disabled={isLoading}
              value={field.value}
              onChange={(e) => {
                const selected = Array.from(e.target.selectedOptions, (opt) => opt.value);
                field.onChange(selected);
              }}
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500"
            >
              {DEFAULT_STAKEHOLDERS.map((stakeholder) => (
                <option key={stakeholder} value={stakeholder}>
                  {stakeholder}
                </option>
              ))}
            </select>
          )}
        />
        {errors.who && <p className="mt-1 text-sm text-red-600">{errors.who.message}</p>}
      </div>

      <div>
        <label htmlFor="how" className="block text-sm font-medium text-gray-700">
          How (Como) *
        </label>
        <textarea
          id="how"
          {...register('how')}
          maxLength={500}
          disabled={isLoading}
          className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500"
          placeholder="Describe the approach or methodology"
          rows={3}
        />
        {errors.how && <p className="mt-1 text-sm text-red-600">{errors.how.message}</p>}
      </div>

      <div>
        <label htmlFor="howMuch" className="block text-sm font-medium text-gray-700">
          How Much (Quanto) - Budget USD *
        </label>
        <div className="mt-1 relative">
          <span className="absolute left-3 top-2 text-gray-500">$</span>
          <input
            id="howMuch"
            type="number"
            {...register('howMuch', { valueAsNumber: true })}
            step="0.01"
            min="0"
            max="999999999.99"
            disabled={isLoading}
            className="block w-full pl-7 pr-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500"
            placeholder="0.00"
          />
        </div>
        {errors.howMuch && <p className="mt-1 text-sm text-red-600">{errors.howMuch.message}</p>}
      </div>

      <div className="flex gap-4 pt-4">
        <button
          type="submit"
          disabled={isLoading}
          className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-md font-medium hover:bg-blue-700 disabled:bg-blue-400"
        >
          {isLoading ? 'Submitting...' : 'Submit'}
        </button>
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            disabled={isLoading}
            className="flex-1 bg-gray-200 text-gray-800 py-2 px-4 rounded-md font-medium hover:bg-gray-300"
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
};

export default Form5W2H;
