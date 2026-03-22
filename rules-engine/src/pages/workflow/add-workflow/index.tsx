import React from 'react';
import { Button, Box, Typography, FormControl } from '@mui/material';
import { FormProvider, useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import Datepicker from '../../../components/datepicker';
import type { AddWorkflowType } from '../../../types/AddWorkflowInterface';
import { AddWorkflowSchema } from '../../../helpers/validation/workflow/AddWorkflowValidation';
import { useScopedTranslations } from '../../../hooks/useScopedTranslations';
import Divider from '@mui/material/Divider';
import LabelControl from '../../../components/label';
import { fetchUsers } from '../../../services/WorkflowService'
import TextBoxControl from '../../../components/textbox';
import { useNotification } from '../../../context/NotificationContext';
import { useNavigate } from 'react-router-dom';

const AddUser: React.FC = () => {
  const { showSuccess, showError } = useNotification();
  const { translate } = useScopedTranslations(['add-workflow', 'common']);
  const navigate = useNavigate();

  const methods = useForm<AddWorkflowType>({
    resolver: yupResolver(AddWorkflowSchema(translate)),
    defaultValues: { name: '', description: '' }
  });

  const { handleSubmit, control } = methods;

  const onSubmit = async (data: AddWorkflowType) => {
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
        {translate('add-workflow:AddWorkflowForm.title')}
      </Typography>
      <Divider></Divider> <br></br>
      <FormProvider {...methods}>
        <form onSubmit={handleSubmit(onSubmit)} noValidate>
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
              <LabelControl label={translate('add-workflow:AddWorkflowForm.label.name')} required />
              <TextBoxControl
                placeholder={translate('add-workflow:AddWorkflowForm.placeHolder.name')}
                control={control}
                name="name"
              />
            </FormControl>

            <FormControl>
              <LabelControl label={translate('add-workflow:AddWorkflowForm.label.description')} required />
              <TextBoxControl
                placeholder={translate('add-workflow:AddWorkflowForm.placeHolder.description')}
                control={control}
                name="description"
              />
            </FormControl>

            <FormControl>
              <LabelControl label={translate('add-workflow:AddWorkflowForm.label.effectiveDate')} />
              <Datepicker
                control={control}
                format="MM-DD-YYYY"
                readOnly
                disableFuture
                placeholder={translate('add-workflow:AddWorkflowForm.placeHolder.effectiveDate')}
                name="EffectiveDate"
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
              onClick={() => navigate("/workflow")}
            >
              Back to Workflow List
            </Button>
        </form>
      </FormProvider>
    </Box>
  );
};

export default AddUser;
