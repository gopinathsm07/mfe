import * as Yup from 'yup';
import { AddUserSchema } from '../helpers/validation/user/AddUserValidation';

export type AddUserType = Yup.InferType<ReturnType<typeof AddUserSchema>>;