import * as Yup from 'yup';
export const AddWorkflowSchema = (translate: (key: string, options?: Record<string, unknown>) => string) =>
  Yup.lazy(() =>
    Yup.object({
      name: Yup.string()
        .required(translate('common:validation.required'))
        .min(3, translate('common:validation.minLength', { count: 3 }))
        .max(50, translate('common:validation.maxLength', { count: 50 })),

      description: Yup.string()
        .required(translate('common:validation.required'))
        .min(3, translate('common:validation.minLength', { count: 3 }))
        .max(500, translate('common:validation.maxLength', { count: 500 })),

      DOB: Yup.date().nullable().optional()
    })
  );
