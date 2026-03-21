import * as Yup from 'yup';
export const AddUserSchema = (translate: (key: string, options?: Record<string, unknown>) => string) =>
  Yup.lazy(() =>
    Yup.object({
      lastName: Yup.string()
        .required(translate('common:validation.required'))
        .min(3, translate('common:validation.minLength', { count: 3 }))
        .max(50, translate('common:validation.maxLength', { count: 50 })),

      firstName: Yup.string()
        .required(translate('common:validation.required'))
        .min(3, translate('common:validation.minLength', { count: 3 }))
        .max(50, translate('common:validation.maxLength', { count: 50 })),

      DOB: Yup.date().nullable().optional()
    })
  );
