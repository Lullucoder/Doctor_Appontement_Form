import { useState } from 'react';
import {
  Card,
  CardContent,
  CardHeader,
  TextField,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  RadioGroup,
  FormControlLabel,
  Radio,
  Checkbox,
  Button,
  Grid,
  FormHelperText,
  Box,
  Snackbar,
  Alert,
} from '@mui/material';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { TimePicker } from '@mui/x-date-pickers/TimePicker';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import dayjs from 'dayjs';

const doctors = [
  { name: 'Dr. Rao', department: 'Cardiology' },
  { name: 'Dr. Meera', department: 'Dermatology' },
  { name: 'Dr. Arjun', department: 'Pediatrics' },
  { name: 'Dr. Singh', department: 'General Medicine' },
];

const departments = ['Cardiology', 'Dermatology', 'Pediatrics', 'General Medicine'];

const initialFormState = {
  patientName: '',
  phoneNumber: '',
  email: '',
  doctor: '',
  department: '',
  appointmentDate: null,
  appointmentTime: null,
  visitType: 'New',
  symptoms: '',
  consent: false,
};

const AppointmentForm = ({ onAddAppointment, editingAppointment, onUpdateAppointment }) => {
  const [formData, setFormData] = useState(
    editingAppointment || initialFormState
  );
  const [errors, setErrors] = useState({});
  const [snackbar, setSnackbar] = useState({ open: false, message: '' });

  const validatePhone = (phone) => {
    const phoneRegex = /^\d{10}$/;
    return phoneRegex.test(phone);
  };

  const validateEmail = (email) => {
    if (!email) return true; // Email is optional
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.patientName.trim()) {
      newErrors.patientName = 'Patient name is required';
    }

    if (!formData.phoneNumber.trim()) {
      newErrors.phoneNumber = 'Phone number is required';
    } else if (!validatePhone(formData.phoneNumber)) {
      newErrors.phoneNumber = 'Phone number must be 10 digits';
    }

    if (formData.email && !validateEmail(formData.email)) {
      newErrors.email = 'Invalid email format';
    }

    if (!formData.doctor) {
      newErrors.doctor = 'Doctor is required';
    }

    if (!formData.department) {
      newErrors.department = 'Department is required';
    }

    if (!formData.appointmentDate) {
      newErrors.appointmentDate = 'Appointment date is required';
    }

    if (!formData.appointmentTime) {
      newErrors.appointmentTime = 'Appointment time is required';
    }

    if (!formData.consent) {
      newErrors.consent = 'You must agree to clinic policies';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (validateForm()) {
      const appointmentData = {
        ...formData,
        id: editingAppointment?.id || Date.now(),
        status: 'Booked',
        appointmentDate: formData.appointmentDate.format('YYYY-MM-DD'),
        appointmentTime: formData.appointmentTime.format('HH:mm'),
      };

      if (editingAppointment) {
        onUpdateAppointment(appointmentData);
        setSnackbar({ open: true, message: 'Appointment updated successfully!' });
      } else {
        onAddAppointment(appointmentData);
        setSnackbar({ open: true, message: 'Appointment booked successfully!' });
      }

      handleReset();
    }
  };

  const handleReset = () => {
    setFormData(initialFormState);
    setErrors({});
  };

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    // Clear error for this field when user starts typing
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }));
    }
  };

  const handleDoctorChange = (value) => {
    const selectedDoctor = doctors.find(
      (doc) => `${doc.name} - ${doc.department}` === value
    );
    setFormData((prev) => ({
      ...prev,
      doctor: value,
      department: selectedDoctor?.department || '',
    }));
    if (errors.doctor) {
      setErrors((prev) => ({ ...prev, doctor: '' }));
    }
  };

  const isFormValid = () => {
    return (
      formData.patientName.trim() &&
      formData.phoneNumber.trim() &&
      validatePhone(formData.phoneNumber) &&
      (!formData.email || validateEmail(formData.email)) &&
      formData.doctor &&
      formData.department &&
      formData.appointmentDate &&
      formData.appointmentTime &&
      formData.consent
    );
  };

  return (
    <LocalizationProvider dateAdapter={AdapterDayjs}>
      <Card elevation={3}>
        <CardHeader
          title={editingAppointment ? 'Edit Appointment' : 'Book Appointment'}
          titleTypographyProps={{ variant: 'h5', fontWeight: 'bold' }}
          sx={{ bgcolor: 'primary.main', color: 'white' }}
        />
        <CardContent>
          <Box component="form" onSubmit={handleSubmit}>
            <Grid container spacing={3}>
              {/* Patient Name */}
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Patient Name"
                  required
                  value={formData.patientName}
                  onChange={(e) => handleChange('patientName', e.target.value)}
                  error={!!errors.patientName}
                  helperText={errors.patientName}
                />
              </Grid>

              {/* Phone Number */}
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Phone Number"
                  required
                  value={formData.phoneNumber}
                  onChange={(e) => handleChange('phoneNumber', e.target.value)}
                  error={!!errors.phoneNumber}
                  helperText={errors.phoneNumber || '10-digit phone number'}
                  inputProps={{ maxLength: 10 }}
                />
              </Grid>

              {/* Email */}
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => handleChange('email', e.target.value)}
                  error={!!errors.email}
                  helperText={errors.email || 'Optional'}
                />
              </Grid>

              {/* Doctor */}
              <Grid item xs={12} md={6}>
                <FormControl fullWidth required error={!!errors.doctor}>
                  <InputLabel>Doctor</InputLabel>
                  <Select
                    value={formData.doctor}
                    onChange={(e) => handleDoctorChange(e.target.value)}
                    label="Doctor"
                  >
                    {doctors.map((doc) => (
                      <MenuItem
                        key={`${doc.name}-${doc.department}`}
                        value={`${doc.name} - ${doc.department}`}
                      >
                        {doc.name} - {doc.department}
                      </MenuItem>
                    ))}
                  </Select>
                  {errors.doctor && <FormHelperText>{errors.doctor}</FormHelperText>}
                </FormControl>
              </Grid>

              {/* Department */}
              <Grid item xs={12} md={6}>
                <FormControl fullWidth required error={!!errors.department}>
                  <InputLabel>Department</InputLabel>
                  <Select
                    value={formData.department}
                    onChange={(e) => handleChange('department', e.target.value)}
                    label="Department"
                  >
                    {departments.map((dept) => (
                      <MenuItem key={dept} value={dept}>
                        {dept}
                      </MenuItem>
                    ))}
                  </Select>
                  {errors.department && (
                    <FormHelperText>{errors.department}</FormHelperText>
                  )}
                </FormControl>
              </Grid>

              {/* Appointment Date */}
              <Grid item xs={12} md={6}>
                <DatePicker
                  label="Appointment Date *"
                  value={formData.appointmentDate}
                  onChange={(newValue) => handleChange('appointmentDate', newValue)}
                  minDate={dayjs()}
                  slotProps={{
                    textField: {
                      fullWidth: true,
                      error: !!errors.appointmentDate,
                      helperText: errors.appointmentDate || 'Future dates only',
                    },
                  }}
                />
              </Grid>

              {/* Appointment Time */}
              <Grid item xs={12} md={6}>
                <TimePicker
                  label="Appointment Time *"
                  value={formData.appointmentTime}
                  onChange={(newValue) => handleChange('appointmentTime', newValue)}
                  minTime={dayjs().hour(9).minute(0)}
                  maxTime={dayjs().hour(17).minute(0)}
                  slotProps={{
                    textField: {
                      fullWidth: true,
                      error: !!errors.appointmentTime,
                      helperText: errors.appointmentTime || 'Clinic hours: 09:00 - 17:00',
                    },
                  }}
                />
              </Grid>

              {/* Visit Type */}
              <Grid item xs={12} md={6}>
                <FormControl component="fieldset">
                  <InputLabel
                    shrink
                    sx={{
                      position: 'relative',
                      transform: 'none',
                      mb: 1,
                      color: 'text.primary',
                    }}
                  >
                    Visit Type
                  </InputLabel>
                  <RadioGroup
                    row
                    value={formData.visitType}
                    onChange={(e) => handleChange('visitType', e.target.value)}
                  >
                    <FormControlLabel value="New" control={<Radio />} label="New" />
                    <FormControlLabel
                      value="Follow-up"
                      control={<Radio />}
                      label="Follow-up"
                    />
                  </RadioGroup>
                </FormControl>
              </Grid>

              {/* Symptoms / Notes */}
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Symptoms / Notes"
                  multiline
                  rows={3}
                  value={formData.symptoms}
                  onChange={(e) => handleChange('symptoms', e.target.value)}
                  helperText={`${formData.symptoms.length}/200 characters`}
                  inputProps={{ maxLength: 200 }}
                />
              </Grid>

              {/* Consent Checkbox */}
              <Grid item xs={12}>
                <FormControl error={!!errors.consent}>
                  <FormControlLabel
                    control={
                      <Checkbox
                        checked={formData.consent}
                        onChange={(e) => handleChange('consent', e.target.checked)}
                      />
                    }
                    label="I agree to clinic policies *"
                  />
                  {errors.consent && <FormHelperText>{errors.consent}</FormHelperText>}
                </FormControl>
              </Grid>

              {/* Buttons */}
              <Grid item xs={12}>
                <Box sx={{ display: 'flex', gap: 2, justifyContent: 'flex-end' }}>
                  <Button
                    variant="outlined"
                    color="secondary"
                    onClick={handleReset}
                    type="button"
                  >
                    Reset
                  </Button>
                  <Button
                    variant="contained"
                    color="primary"
                    type="submit"
                    disabled={!isFormValid()}
                  >
                    {editingAppointment ? 'Update' : 'Submit'}
                  </Button>
                </Box>
              </Grid>
            </Grid>
          </Box>
        </CardContent>
      </Card>

      {/* Snackbar for success messages */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={3000}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
        anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
      >
        <Alert severity="success" sx={{ width: '100%' }}>
          {snackbar.message}
        </Alert>
      </Snackbar>
    </LocalizationProvider>
  );
};

export default AppointmentForm;
