import * as Yup from 'yup';
import { AddWorkflowSchema } from '../helpers/validation/workflow/AddWorkflowValidation';

export type AddWorkflowType = Yup.InferType<ReturnType<typeof AddWorkflowSchema>>;