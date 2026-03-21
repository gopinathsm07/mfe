import React from 'react';
import { Button, Box, Typography, FormControl } from '@mui/material';
import { FormProvider, useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import Datepicker from '../../../components/datepicker';
import type { AddUserType } from '../../../types/AddUserInterface';
import { AddUserSchema } from '../../../helpers/validation/user/AddUserValidation';
import { useScopedTranslations } from '../../../hooks/useScopedTranslations';
import Divider from '@mui/material/Divider';
import LabelControl from '../../../components/label';
import { fetchUsers } from '../../../services/UserService'
import TextBoxControl from '../../../components/textbox';
import { useNotification } from '../../../context/NotificationContext';
import { useNavigate } from 'react-router-dom';

const AddUser: React.FC = () => {
  const { showSuccess, showError } = useNotification();
  const { translate } = useScopedTranslations(['add-user', 'common']);
  const navigate = useNavigate();

  const methods = useForm<AddUserType>({
    resolver: yupResolver(AddUserSchema(translate)),
    defaultValues: { lastName: '', firstName: '' }
  });

  const { handleSubmit, control } = methods;

  const onSubmit = async (data: AddUserType) => {
    try {
      const result = await fetchUsers(data);
      console.log(result);
      showSuccess("Success");
    }
    catch (error) {
      console.error(error);
      showError("Error");
    }
  };

  return (
    <Box
      sx={{
        p: { xs: 2, sm: 4 }
      }}>
      <Typography variant="h5" gutterBottom>
        {translate('add-user:AddUserForm.title')}
      </Typography>
      <Divider></Divider> <br></br>
      <FormProvider {...methods}>
        <form onSubmit={handleSubmit(onSubmit)} noValidate>
          {/* Responsive grid for form fields */}
          <Box
            sx={{
              display: 'grid',
              gap: 2,
              gridTemplateColumns: {
                xs: '1fr',
                sm: '1fr 1fr',
                md: 'repeat(6, 1fr)'
              }
            }}>

            <FormControl>
              <LabelControl label={translate('add-user:AddUserForm.label.userLastName')} required />
              <TextBoxControl
                placeholder={translate('add-user:AddUserForm.placeHolder.userLastName')}
                control={control}
                name="lastName"
              />
            </FormControl>

            <FormControl>
              <LabelControl label={translate('add-user:AddUserForm.label.userFirstName')} required />
              <TextBoxControl
                placeholder={translate('add-user:AddUserForm.placeHolder.userFirstName')}
                control={control}
                name="firstName"
              />
            </FormControl>

            <FormControl>
              <LabelControl label={translate('add-user:AddUserForm.label.dob')} />
              <Datepicker
                control={control}
                format="MM-DD-YYYY"
                readOnly
                disableFuture
                placeholder={translate('add-user:AddUserForm.placeHolder.dob')}
                name="DOB"
                slotProps={{ popper: { placement: 'top-start' } }}
              />
            </FormControl>
          </Box>

          {/* Submit Button */}
          <Box sx={{ mt: 3, display: 'flex', justifyContent: 'flex-end' }}>
            <Button variant="contained" type="submit">
              {translate('common:save')}
            </Button>
          </Box>
            <Button sx={{ mt: 3, display: 'flex', justifyContent: 'flex-end' }}
              variant="contained"
              onClick={() => navigate("/users")}
            >
              Back to User List
            </Button>
        </form>
      </FormProvider>
    </Box>
  );
};

export default AddUser;
